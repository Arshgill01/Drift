import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ensureSeedData } from "@/lib/seed";
import { runEvaluations, getOrRunEvalResults } from "@/lib/evals/run";
import { getRecentTraces, listBriefings, listSnapshots } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function SystemPage() {
  await ensureSeedData();

  let evalResults = getOrRunEvalResults();
  if (!evalResults) {
    const summaries = await runEvaluations();
    evalResults = {
      generatedAt: new Date().toISOString(),
      summaries
    };
  }

  const traces = getRecentTraces(30);

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Gradient System View</CardTitle>
          <CardDescription>Architecture and operational summary for judges.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-md border p-3">
            <p className="font-semibold">Managed Agents</p>
            <p>Drift Router (parent)</p>
            <p>Policy Coach (child)</p>
          </div>
          <div className="rounded-md border p-3">
            <p className="font-semibold">ADK Workflow</p>
            <p>{"Drift Core: ingest -> normalize -> diff -> classify -> summarize -> impact"}</p>
          </div>
          <div className="rounded-md border p-3">
            <p className="font-semibold">Knowledge Base</p>
            <p>ca-renter-rights (single canonical KB)</p>
          </div>
          <div className="rounded-md border p-3">
            <p className="font-semibold">Function Routing</p>
            <p>fetch-policy-source, get-user-profile, format-notification</p>
          </div>
          <div className="rounded-md border p-3">
            <p className="font-semibold">Guardrails</p>
            <p>Sensitive Data Detection, Jailbreak Prevention, Content Moderation</p>
          </div>
          <div className="rounded-md border p-3">
            <p className="font-semibold">Stored Assets</p>
            <p>
              {listSnapshots().length} snapshots | {listBriefings().length} briefings
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Evaluation Summary</CardTitle>
          <CardDescription>{evalResults.generatedAt}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          {evalResults.summaries.map((row) => (
            <p key={row.group}>
              {row.group}: {row.passed}/{row.total} ({row.accuracy}%)
            </p>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Trace Log (Recent)</CardTitle>
          <CardDescription>Use official Gradient tracing UI in demo for deep drill-down.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-xs">
          {traces.map((trace) => (
            <p key={trace.id} className="rounded-md border bg-muted/40 p-2">
              [{new Date(trace.at).toLocaleTimeString()}] {trace.kind}::{trace.name} - {trace.status}
              {trace.durationMs ? ` (${trace.durationMs}ms)` : ""}
            </p>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
