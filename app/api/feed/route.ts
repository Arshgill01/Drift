import { NextResponse } from "next/server";
import { ensureSeedData } from "@/lib/seed";
import { listBriefings } from "@/lib/store";

export async function GET() {
  await ensureSeedData();
  return NextResponse.json({ items: listBriefings() });
}
