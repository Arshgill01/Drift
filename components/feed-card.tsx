import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { ChangeBriefing } from "@/lib/types";

interface Props {
  briefing: ChangeBriefing;
}

function urgencyVariant(urgency: ChangeBriefing["urgency"]) {
  if (urgency === "high") return "high" as const;
  if (urgency === "medium") return "medium" as const;
  return "low" as const;
}

export function FeedCard({ briefing }: Props) {
  return (
    <Card className="transition hover:-translate-y-0.5 hover:shadow-md" data-urgency={briefing.urgency}>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="text-lg">{briefing.title}</CardTitle>
            <CardDescription>
              {briefing.jurisdiction} pilot | {new Date(briefing.createdAt).toLocaleDateString()}
            </CardDescription>
          </div>
          <Badge variant={urgencyVariant(briefing.urgency)}>{briefing.urgency.toUpperCase()}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <p>{briefing.summary}</p>
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline">{briefing.significance}</Badge>
          <Badge variant="secondary">{briefing.affectedAudience}</Badge>
        </div>
        <Link className="inline-block text-sm font-semibold text-primary underline-offset-4 hover:underline" href={`/briefings/${briefing.id}`}>
          Open briefing
        </Link>
      </CardContent>
    </Card>
  );
}
