import { NextResponse } from "next/server";
import { functionRegistry } from "@/lib/functions";
import { getBriefingById } from "@/lib/store";

export async function POST(request: Request) {
  const body = (await request.json()) as { briefingId?: string; affected?: boolean };

  if (!body.briefingId) {
    return NextResponse.json({ error: "briefingId is required" }, { status: 400 });
  }

  const briefing = getBriefingById(body.briefingId);
  if (!briefing) {
    return NextResponse.json({ error: "Briefing not found" }, { status: 404 });
  }

  const payload = await functionRegistry["format-notification"](briefing, body.affected ?? false);
  return NextResponse.json({ payload });
}
