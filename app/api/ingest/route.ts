import { NextResponse } from "next/server";
import { runDriftCoreIngest } from "@/lib/drift-core/workflow";
import { functionRegistry } from "@/lib/functions";
import { getUserProfile } from "@/lib/store";

interface IngestBody {
  sourceId: string;
  title: string;
  jurisdiction: "CA" | "SF";
  sourceUrl: string;
  versionTag: string;
  publishedAt: string;
  url?: string;
  controlledText?: string;
}

export async function POST(request: Request) {
  const body = (await request.json()) as IngestBody;

  if (!body.sourceId || !body.title || !body.jurisdiction || !body.sourceUrl || !body.versionTag || !body.publishedAt) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const source = await functionRegistry["fetch-policy-source"]({
    url: body.url,
    controlledText: body.controlledText
  });

  const result = await runDriftCoreIngest({
    sourceId: body.sourceId,
    title: body.title,
    jurisdiction: body.jurisdiction,
    sourceUrl: body.sourceUrl,
    versionTag: body.versionTag,
    publishedAt: body.publishedAt,
    content: source.text
  });

  const notification = result.briefing
    ? await functionRegistry["format-notification"](
        result.briefing,
        result.briefing.impactByProfile[getUserProfile().id]?.affected ?? false
      )
    : null;

  return NextResponse.json({
    snapshot: result.snapshot,
    briefing: result.briefing,
    notification
  });
}
