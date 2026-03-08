import { NextResponse } from "next/server";
import { ensureSeedData } from "@/lib/seed";
import { runDriftRouterChat } from "@/lib/gradient/client";
import { getUserProfile } from "@/lib/store";

export async function POST(request: Request) {
  await ensureSeedData();

  const body = (await request.json()) as { message?: string };
  const message = body.message?.trim();

  if (!message) {
    return NextResponse.json({ error: "Message is required" }, { status: 400 });
  }

  const result = await runDriftRouterChat({
    message,
    profile: getUserProfile()
  });

  return NextResponse.json(result);
}
