import { NextResponse } from "next/server";
import { ensureSeedData } from "@/lib/seed";
import { listBriefings, listSnapshots } from "@/lib/store";

export async function POST() {
  await ensureSeedData();
  return NextResponse.json({ snapshots: listSnapshots().length, briefings: listBriefings().length });
}
