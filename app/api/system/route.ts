import { NextResponse } from "next/server";
import { runEvaluations, getOrRunEvalResults } from "@/lib/evals/run";
import { ensureSeedData } from "@/lib/seed";
import { getRecentTraces, listBriefings, listSnapshots } from "@/lib/store";

export async function GET() {
  await ensureSeedData();
  let evalResults = getOrRunEvalResults();
  if (!evalResults) {
    evalResults = {
      generatedAt: new Date().toISOString(),
      summaries: await runEvaluations()
    };
  }

  return NextResponse.json({
    architecture: {
      managedAgents: ["Drift Router", "Policy Coach"],
      adkWorkflow: "Drift Core",
      knowledgeBase: "ca-renter-rights",
      functions: ["fetch-policy-source", "get-user-profile", "format-notification"],
      guardrails: ["SensitiveDataDetection", "JailbreakPrevention", "ContentModeration"]
    },
    counts: {
      snapshots: listSnapshots().length,
      briefings: listBriefings().length
    },
    evals: evalResults,
    traces: getRecentTraces(40)
  });
}
