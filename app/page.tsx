import { FeedCard } from "@/components/feed-card";
import { IngestPanel } from "@/components/ingest-panel";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ensureSeedData } from "@/lib/seed";
import { getUserProfile, listBriefings } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  await ensureSeedData();
  const feed = listBriefings();
  const profile = getUserProfile();

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Change Feed</CardTitle>
          <CardDescription>
            Drift monitors California + San Francisco renter policy snapshots and highlights meaningful updates.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 text-sm sm:grid-cols-3">
          <div className="rounded-md border bg-muted/40 p-3">
            <p className="font-semibold">Profile in use</p>
            <p>{profile.city}</p>
          </div>
          <div className="rounded-md border bg-muted/40 p-3">
            <p className="font-semibold">Recent changes</p>
            <p>{feed.length}</p>
          </div>
          <div className="rounded-md border bg-muted/40 p-3">
            <p className="font-semibold">Canonical KB</p>
            <p>ca-renter-rights</p>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        {feed.map((briefing) => (
          <FeedCard key={briefing.id} briefing={briefing} />
        ))}
      </div>

      <IngestPanel />
    </div>
  );
}
