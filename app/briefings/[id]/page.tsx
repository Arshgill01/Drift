import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ensureSeedData } from "@/lib/seed";
import { getBriefingById, getUserProfile } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function BriefingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await ensureSeedData();
  const { id } = await params;
  const briefing = getBriefingById(id);

  if (!briefing) {
    notFound();
  }

  const profile = getUserProfile();
  const profileImpact = briefing.impactByProfile[profile.id];

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">{briefing.jurisdiction}</Badge>
            <Badge variant={briefing.urgency === "high" ? "high" : briefing.urgency === "medium" ? "medium" : "low"}>
              {briefing.urgency.toUpperCase()}
            </Badge>
            <Badge variant="secondary">{briefing.significance}</Badge>
          </div>
          <CardTitle>{briefing.title}</CardTitle>
          <CardDescription>{briefing.summary}</CardDescription>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>What Changed</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          {briefing.whatChanged.map((line) => (
            <p key={line} className="rounded-md border bg-muted/40 p-2">
              {line}
            </p>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Why It Matters</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          {briefing.whyItMatters.map((line) => (
            <p key={line}>- {line}</p>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Am I Affected?</CardTitle>
          <CardDescription>
            Using your current profile ({profile.city}, {profile.leaseType})
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p>
            Likely affected: <span className="font-semibold">{profileImpact?.affected ? "Yes" : "No"}</span>
          </p>
          <p>
            Confidence: <span className="font-semibold">{profileImpact?.confidence ?? "n/a"}</span>
          </p>
          {(profileImpact?.reasons ?? []).map((reason) => (
            <p key={reason}>- {reason}</p>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>What To Do Next</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          {briefing.suggestedActions.map((step) => (
            <p key={step}>- {step}</p>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Deadlines and Citations</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          {(briefing.deadlines.length ? briefing.deadlines : ["No explicit deadline extracted."]).map((deadline) => (
            <p key={deadline}>- {deadline}</p>
          ))}
          <div className="pt-2">
            {briefing.citations.map((citation) => (
              <a
                key={citation.sourceUrl}
                href={citation.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="block text-primary underline-offset-2 hover:underline"
              >
                {citation.label}
              </a>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
