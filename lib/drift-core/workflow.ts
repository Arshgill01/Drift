import { randomUUID } from "node:crypto";
import { classifyChange } from "@/lib/drift-core/classify";
import { computeStructuredDiff } from "@/lib/drift-core/diff";
import { normalizePolicyText } from "@/lib/drift-core/normalize";
import { assessProfileImpact } from "@/lib/drift-core/impact";
import { retrieveFromCanonicalKB } from "@/lib/kb/retrieval";
import { createSnapshot, addSnapshot, getLatestSnapshot, getUserProfile, addBriefing } from "@/lib/store";
import { runServerlessInference } from "@/lib/gradient/inference";
import { traceSpan } from "@/lib/tracing";
import type { ChangeBriefing, PolicySnapshot } from "@/lib/types";

interface IngestInput {
  sourceId: string;
  title: string;
  jurisdiction: "CA" | "SF";
  sourceUrl: string;
  versionTag: string;
  publishedAt: string;
  content: string;
}

function summarizeChangedLines(added: string[], removed: string[]) {
  return {
    whatChanged: [
      ...added.slice(0, 2).map((line) => `Added: ${line}`),
      ...removed.slice(0, 2).map((line) => `Removed: ${line}`)
    ],
    whyItMatters: added.length || removed.length
      ? ["Language changed in tenant-protection text that can alter renter obligations or timelines."]
      : ["No meaningful language shift detected."],
    deadlines: [...added, ...removed]
      .filter((line) => /\b\d+\s*days?\b/i.test(line))
      .slice(0, 2)
      .map((line) => `Time-sensitive update: ${line}`)
  };
}

function affectedAudienceFromText(text: string) {
  const lower = text.toLowerCase();
  if (lower.includes("no-fault") || lower.includes("relocation")) {
    return "San Francisco tenants facing no-fault eviction notices";
  }
  if (lower.includes("rent increase") || lower.includes("cap")) {
    return "California renters in AB 1482-covered units";
  }
  return "General renter audience";
}

function defaultActions(jurisdiction: "CA" | "SF") {
  const common = [
    "Review the full updated text and compare against your latest notice or lease terms.",
    "Save a dated copy of this change for your records."
  ];
  if (jurisdiction === "SF") {
    return [
      "If you receive a notice, verify timing and payment requirements with the SF Rent Board.",
      ...common
    ];
  }
  return [
    "Check whether your unit is covered under AB 1482 protections.",
    ...common
  ];
}

export async function runDriftCoreIngest(input: IngestInput): Promise<{
  snapshot: PolicySnapshot;
  briefing: ChangeBriefing | null;
}> {
  return traceSpan("workflow", "Drift Core", { sourceId: input.sourceId, stage: "ingest" }, async () => {
    const normalizedText = normalizePolicyText(input.content);
    const previous = getLatestSnapshot(input.sourceId);

    const snapshot = createSnapshot({
      sourceId: input.sourceId,
      title: input.title,
      jurisdiction: input.jurisdiction,
      sourceUrl: input.sourceUrl,
      versionTag: input.versionTag,
      publishedAt: input.publishedAt,
      content: normalizedText
    });

    addSnapshot(snapshot);

    if (!previous) {
      return { snapshot, briefing: null };
    }

    const diff = computeStructuredDiff(previous.content, normalizedText);
    if (diff.added.length === 0 && diff.removed.length === 0) {
      return { snapshot, briefing: null };
    }

    const classification = classifyChange(diff);

    const localSummary = summarizeChangedLines(diff.added, diff.removed);
    const llmSummary = await runServerlessInference(
      [
        "You are Drift Core.",
        "Summarize renter policy change in plain language in under 80 words.",
        `Added lines: ${diff.added.join(" | ")}`,
        `Removed lines: ${diff.removed.join(" | ")}`
      ].join("\n")
    );

    const baseProfile = getUserProfile();
    const impact = assessProfileImpact({
      profile: baseProfile,
      changedLines: [...diff.added, ...diff.removed],
      jurisdiction: input.jurisdiction,
      defaultUrgency: classification.urgency
    });

    const kbHits = retrieveFromCanonicalKB(`${input.title} ${diff.added.join(" ")}`, 3);

    const briefing: ChangeBriefing = {
      id: randomUUID(),
      sourceId: input.sourceId,
      title: input.title,
      jurisdiction: input.jurisdiction,
      createdAt: new Date().toISOString(),
      previousSnapshotId: previous.id,
      newSnapshotId: snapshot.id,
      significance: classification.significance,
      urgency: impact.urgency,
      affectedAudience: affectedAudienceFromText([...diff.added, ...diff.removed].join(" ")),
      summary:
        llmSummary ??
        `${classification.significance.toUpperCase()} change detected: ${localSummary.whatChanged[0] ?? "policy text updated."}`,
      whatChanged: localSummary.whatChanged,
      whyItMatters: [...classification.reasons, ...localSummary.whyItMatters],
      whoIsAffected: impact.affected
        ? ["Users with matching profile signals", ...impact.profileSignals]
        : ["Likely narrow or indirect impact based on current profile."],
      deadlines: localSummary.deadlines,
      suggestedActions: [...impact.nextSteps, ...defaultActions(input.jurisdiction)],
      citations: kbHits.map((hit) => ({
        label: hit.title,
        sourceUrl: hit.sourceUrl,
        snippet: hit.text
      })),
      impactByProfile: {
        [baseProfile.id]: impact
      }
    };

    if (classification.significance === "cosmetic") {
      briefing.summary = "Cosmetic update detected. No material renter-rights shift found.";
      briefing.urgency = "low";
      briefing.suggestedActions = ["No immediate action needed. Keep for record continuity."];
    }

    addBriefing(briefing);
    return { snapshot, briefing };
  });
}
