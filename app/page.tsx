import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ensureSeedData } from "@/lib/seed";
import { getUserProfile, listBriefings } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  await ensureSeedData();
  const feed = listBriefings();
  const profile = getUserProfile();
  const meaningfulCount = feed.filter((briefing) => briefing.significance === "meaningful").length;
  const sfCount = feed.filter((briefing) => briefing.jurisdiction === "SF").length;
  const featured = feed.find((briefing) => briefing.significance === "meaningful") ?? feed[0];
  const profileImpact = featured?.impactByProfile[profile.id];
  const recentFeed = feed.filter((briefing) => briefing.id !== featured?.id).slice(0, 6);
  const latestDetection = featured ? new Date(featured.createdAt).toLocaleDateString() : null;

  return (
    <div className="space-y-6">
      <section
        className="relative overflow-hidden rounded-2xl border bg-gradient-to-br from-card via-card to-secondary/40 px-5 py-6 shadow-sm sm:px-7"
        data-testid="home-hero"
      >
        <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-primary/10 blur-2xl" />
        <div className="relative grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div className="space-y-3">
            <Badge variant="outline" className="w-fit">
              California baseline + San Francisco pilot
            </Badge>
            <h2 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
              When renter rules shift, Drift flags what changed, who it affects, and what to do next.
            </h2>
            <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
              Feed-first policy change monitoring grounded in controlled snapshots, with personalized impact tied to
              your renter profile.
            </p>
            {featured && (
              <div className="flex flex-wrap items-center gap-2 rounded-lg border bg-background/80 p-2.5 text-sm">
                <Badge variant="secondary" className="font-semibold">
                  Latest meaningful update
                </Badge>
                <p className="truncate font-medium">{featured.title}</p>
                <Link className="font-semibold text-primary underline-offset-4 hover:underline" href={`/briefings/${featured.id}`}>
                  Review change
                </Link>
              </div>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-lg border bg-muted/40 p-3">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Changes tracked</p>
              <p className="text-2xl font-semibold">{feed.length}</p>
            </div>
            <div className="rounded-lg border bg-muted/40 p-3">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Meaningful</p>
              <p className="text-2xl font-semibold">{meaningfulCount}</p>
            </div>
            <div className="rounded-lg border bg-muted/40 p-3">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">SF updates</p>
              <p className="text-2xl font-semibold">{sfCount}</p>
            </div>
            <div className="rounded-lg border bg-muted/40 p-3">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Profile city</p>
              <p className="text-lg font-semibold">{profile.city}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <Card
          className="border-primary/50 bg-gradient-to-br from-card to-primary/10 shadow-md"
          data-testid="home-featured-change"
          data-urgency={featured?.urgency}
        >
          <CardHeader>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="default">{featured?.significance === "meaningful" ? "Featured meaningful change" : "Latest change"}</Badge>
              {featured && (
                <>
                  <Badge variant="outline">{featured.jurisdiction}</Badge>
                  <Badge variant={featured.urgency === "high" ? "high" : featured.urgency === "medium" ? "medium" : "low"}>
                    {featured.urgency.toUpperCase()}
                  </Badge>
                  <Badge variant="secondary">{featured.affectedAudience}</Badge>
                </>
              )}
            </div>
            <CardTitle className="text-2xl leading-tight">{featured?.title ?? "No policy changes yet"}</CardTitle>
            <CardDescription className="text-base">
              {featured?.summary ?? "Drift will surface the highest-impact update as soon as one is available."}
            </CardDescription>
            {latestDetection && <p className="text-sm font-medium text-muted-foreground">Detected {latestDetection}</p>}
          </CardHeader>
          {featured && (
            <CardContent className="space-y-4 text-sm">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border bg-background/70 p-3">
                  <p className="font-semibold">What changed</p>
                  <ul className="mt-2 space-y-1 text-muted-foreground">
                    {featured.whatChanged.slice(0, 2).map((line) => (
                      <li key={line}>- {line}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border bg-background/70 p-3">
                  <p className="font-semibold">Who is most affected</p>
                  <ul className="mt-2 space-y-1 text-muted-foreground">
                    {featured.whoIsAffected.slice(0, 2).map((line) => (
                      <li key={line}>- {line}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <Link className="inline-block text-sm font-semibold text-primary underline-offset-4 hover:underline" href={`/briefings/${featured.id}`}>
                Open full briefing
              </Link>
            </CardContent>
          )}
        </Card>

        <Card data-testid="home-personalized-impact">
          <CardHeader>
            <CardTitle>Why this affects you</CardTitle>
            <CardDescription>
              Based on your profile in {profile.city}: {profile.leaseType}, {profile.buildingAge} building,{" "}
              {profile.unitCount} units.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {featured && profileImpact ? (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={profileImpact.affected ? "high" : "low"}>
                    {profileImpact.affected ? "Likely affected" : "Lower direct impact"}
                  </Badge>
                  <Badge variant="outline">Confidence: {profileImpact.confidence}</Badge>
                </div>
                <div className="space-y-2">
                  {(profileImpact.reasons.length ? profileImpact.reasons : featured.whyItMatters).slice(0, 3).map((line) => (
                    <p key={line} className="rounded-md border bg-muted/40 p-2">
                      {line}
                    </p>
                  ))}
                </div>
                <div>
                  <p className="mb-1 font-semibold">Suggested next step</p>
                  <p className="text-muted-foreground">
                    {(profileImpact.nextSteps[0] ?? featured.suggestedActions[0]) ?? "Review the full briefing for details."}
                  </p>
                </div>
              </>
            ) : (
              <p className="text-muted-foreground">Personalized impact details will appear after your next policy briefing.</p>
            )}
            <Link className="inline-block font-semibold text-primary underline-offset-4 hover:underline" href="/profile">
              Update renter profile
            </Link>
          </CardContent>
        </Card>
      </div>

      <Card data-testid="home-recent-feed">
        <CardHeader>
          <CardTitle>Recent change feed</CardTitle>
          <CardDescription>Compact view of policy updates across California baseline rules and the SF pilot.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-1">
          {(featured ? [featured, ...recentFeed] : recentFeed).slice(0, 6).map((briefing) => (
            <div key={briefing.id} className="flex flex-col gap-2 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="truncate font-semibold">{briefing.title}</p>
                <p className="line-clamp-1 text-sm text-muted-foreground">{briefing.summary}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{briefing.significance}</Badge>
                <Badge variant="outline">{briefing.jurisdiction}</Badge>
                <Badge variant={briefing.urgency === "high" ? "high" : briefing.urgency === "medium" ? "medium" : "low"}>
                  {briefing.urgency}
                </Badge>
                <Link
                  className="whitespace-nowrap text-sm font-semibold text-primary underline-offset-4 hover:underline"
                  href={`/briefings/${briefing.id}`}
                >
                  Open
                </Link>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
