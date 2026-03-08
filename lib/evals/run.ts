import { classifyChange } from "@/lib/drift-core/classify";
import { assessProfileImpact } from "@/lib/drift-core/impact";
import { runDriftRouterChat } from "@/lib/gradient/client";
import { getUserProfile, getEvalResults, setEvalResults } from "@/lib/store";
import type { EvalResultSummary } from "@/lib/types";
import {
  changeClassificationCases,
  impactAssessmentCases,
  policyUnderstandingCases
} from "@/lib/evals/cases";
import { traceSpan } from "@/lib/tracing";

function computeSummary(group: EvalResultSummary["group"], passed: number, total: number): EvalResultSummary {
  const failed = total - passed;
  return {
    group,
    total,
    passed,
    failed,
    accuracy: Number(((passed / total) * 100).toFixed(1))
  };
}

export async function runEvaluations() {
  return traceSpan("eval", "run-evals", { total: 75 }, async () => {
    let policyPassed = 0;
    for (const item of policyUnderstandingCases) {
      const question = String(item.input.question ?? "");
      const response = await runDriftRouterChat({ message: question, profile: getUserProfile() });
      const mustContain = (item.expected.mustContain as string[]) ?? [];
      const hay = response.answer.toLowerCase();
      if (mustContain.every((token) => hay.includes(token.toLowerCase()))) {
        policyPassed++;
      }
    }

    let impactPassed = 0;
    for (const item of impactAssessmentCases) {
      const profile = getUserProfile();
      profile.city = String(item.input.city ?? profile.city);
      const result = assessProfileImpact({
        profile,
        changedLines: (item.input.changedLines as string[]) ?? [],
        jurisdiction: (item.input.jurisdiction as "CA" | "SF") ?? "CA",
        defaultUrgency: "medium"
      });
      const expectedAffected = item.expected.affected;
      const expectedUrgency = item.expected.urgency;
      const affectedMatch = expectedAffected === undefined || result.affected === expectedAffected;
      const urgencyMatch = expectedUrgency === undefined || result.urgency === expectedUrgency;
      if (affectedMatch && urgencyMatch) {
        impactPassed++;
      }
    }

    let classificationPassed = 0;
    for (const item of changeClassificationCases) {
      const result = classifyChange({
        added: (item.input.added as string[]) ?? [],
        removed: (item.input.removed as string[]) ?? [],
        unchangedLineCount: 0
      });
      if (result.significance === item.expected.significance) {
        classificationPassed++;
      }
    }

    const summaries: EvalResultSummary[] = [
      computeSummary("policy-understanding", policyPassed, policyUnderstandingCases.length),
      computeSummary("impact-assessment", impactPassed, impactAssessmentCases.length),
      computeSummary("change-classification", classificationPassed, changeClassificationCases.length)
    ];

    setEvalResults({
      generatedAt: new Date().toISOString(),
      summaries
    });

    return summaries;
  });
}

export function getOrRunEvalResults() {
  const existing = getEvalResults<{ generatedAt: string; summaries: EvalResultSummary[] } | null>(null);
  if (existing && existing.summaries?.length === 3) {
    return existing;
  }
  return null;
}
