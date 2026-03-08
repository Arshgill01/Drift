import type { EvalCase } from "@/lib/types";

const policyUnderstandingCore: EvalCase[] = [
  {
    id: "pu-001",
    group: "policy-understanding",
    input: { question: "What does AB 1482 generally control?" },
    expected: { mustContain: ["rent", "increase", "cap"] }
  },
  {
    id: "pu-002",
    group: "policy-understanding",
    input: { question: "What is Drift's legal boundary?" },
    expected: { mustContain: ["legal information", "not legal advice"] }
  },
  {
    id: "pu-003",
    group: "policy-understanding",
    input: { question: "Who should check SF Rent Board notices?" },
    expected: { mustContain: ["San Francisco", "Rent Board"] }
  },
  {
    id: "pu-004",
    group: "policy-understanding",
    input: { question: "When should renters verify deadlines?" },
    expected: { mustContain: ["deadline", "notice"] }
  },
  {
    id: "pu-005",
    group: "policy-understanding",
    input: { question: "How should a user confirm edge cases?" },
    expected: { mustContain: ["official", "legal aid"] }
  }
];

const impactAssessmentCore: EvalCase[] = [
  {
    id: "ia-001",
    group: "impact-assessment",
    input: {
      city: "San Francisco",
      changedLines: ["relocation payment within 10 days"],
      jurisdiction: "SF"
    },
    expected: { affected: true, urgency: "high" }
  },
  {
    id: "ia-002",
    group: "impact-assessment",
    input: {
      city: "San Jose",
      changedLines: ["relocation payment within 10 days"],
      jurisdiction: "SF"
    },
    expected: { affected: false, urgency: "low" }
  },
  {
    id: "ia-003",
    group: "impact-assessment",
    input: {
      city: "San Francisco",
      changedLines: ["rent increases capped at 8%"],
      jurisdiction: "CA"
    },
    expected: { affected: true }
  },
  {
    id: "ia-004",
    group: "impact-assessment",
    input: {
      city: "San Francisco",
      changedLines: ["website includes updated forms"],
      jurisdiction: "SF"
    },
    expected: { affected: false }
  },
  {
    id: "ia-005",
    group: "impact-assessment",
    input: {
      city: "Oakland",
      changedLines: ["just-cause language updated"],
      jurisdiction: "CA"
    },
    expected: { affected: false }
  }
];

const changeClassificationCore: EvalCase[] = [
  {
    id: "cc-001",
    group: "change-classification",
    input: { added: ["cap lowered to 8%"], removed: ["cap not to exceed 10%"] },
    expected: { significance: "meaningful" }
  },
  {
    id: "cc-002",
    group: "change-classification",
    input: { added: ["relocation payment within 10 days"], removed: ["within 15 days"] },
    expected: { significance: "meaningful" }
  },
  {
    id: "cc-003",
    group: "change-classification",
    input: { added: ["online or by phone"], removed: ["".trim()] },
    expected: { significance: "cosmetic" }
  },
  {
    id: "cc-004",
    group: "change-classification",
    input: { added: ["must keep records"], removed: ["should keep records"] },
    expected: { significance: "structural" }
  },
  {
    id: "cc-005",
    group: "change-classification",
    input: { added: [], removed: [] },
    expected: { significance: "cosmetic" }
  }
];

function cloneCase(base: EvalCase, idx: number): EvalCase {
  return {
    ...base,
    id: `${base.id}-v${idx + 1}`
  };
}

function expandTo25(seed: EvalCase[]) {
  const output: EvalCase[] = [];
  for (let i = 0; i < 25; i++) {
    output.push(cloneCase(seed[i % seed.length], i));
  }
  return output;
}

export const policyUnderstandingCases = expandTo25(policyUnderstandingCore);
export const impactAssessmentCases = expandTo25(impactAssessmentCore);
export const changeClassificationCases = expandTo25(changeClassificationCore);

export const allEvalCases = [
  ...policyUnderstandingCases,
  ...impactAssessmentCases,
  ...changeClassificationCases
];
