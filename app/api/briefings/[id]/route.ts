import { NextResponse } from "next/server";
import { ensureSeedData } from "@/lib/seed";
import { getBriefingById } from "@/lib/store";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  await ensureSeedData();
  const { id } = await params;
  const item = getBriefingById(id);
  if (!item) {
    return NextResponse.json({ error: "Briefing not found" }, { status: 404 });
  }
  return NextResponse.json({ item });
}
