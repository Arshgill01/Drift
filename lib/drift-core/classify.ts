import type { ChangeSignificance, DiffResult, Urgency } from "@/lib/types";

export interface ClassificationResult {
  significance: ChangeSignificance;
  urgency: Urgency;
  reasons: string[];
}

const policyKeywords = [
  "must",
  "required",
  "deadline",
  "eviction",
  "rent increase",
  "cap",
  "days",
  "just-cause",
  "just cause",
  "relocation"
];

function hasNumericDelta(lines: string[]) {
  return lines.some((line) => /\b\d+%?\b/.test(line));
}

function countPolicyKeywordHits(lines: string[]) {
  return lines.reduce((acc, line) => {
    const lower = line.toLowerCase();
    return acc + policyKeywords.filter((word) => lower.includes(word)).length;
  }, 0);
}

export function classifyChange(diff: DiffResult): ClassificationResult {
  const changedLines = [...diff.added, ...diff.removed];
  const policyHits = countPolicyKeywordHits(changedLines);
  const numericDelta = hasNumericDelta(changedLines);

  if (changedLines.length === 0) {
    return {
      significance: "cosmetic",
      urgency: "low",
      reasons: ["No material text delta found between snapshots."]
    };
  }

  if (policyHits >= 2 && numericDelta) {
    return {
      significance: "meaningful",
      urgency: "high",
      reasons: ["Policy language and numeric thresholds changed.", "Potential direct effect on tenant protections."]
    };
  }

  if (policyHits >= 1) {
    return {
      significance: "structural",
      urgency: "medium",
      reasons: ["Policy-relevant wording changed, but impact appears narrower."]
    };
  }

  if (changedLines.length <= 2) {
    return {
      significance: "cosmetic",
      urgency: "low",
      reasons: ["Small textual edits with no clear policy signal."]
    };
  }

  return {
    significance: "structural",
    urgency: "low",
    reasons: ["Document structure changed without clear policy threshold updates."]
  };
}
