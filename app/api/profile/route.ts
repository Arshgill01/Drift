import { NextResponse } from "next/server";
import { ensureSeedData } from "@/lib/seed";
import { getUserProfile, upsertUserProfile } from "@/lib/store";
import type { UserProfile } from "@/lib/types";

export async function GET() {
  await ensureSeedData();
  return NextResponse.json({ profile: getUserProfile() });
}

export async function PUT(request: Request) {
  await ensureSeedData();
  const body = (await request.json()) as UserProfile;

  if (!body.city || !body.id) {
    return NextResponse.json({ error: "Invalid profile payload" }, { status: 400 });
  }

  const profile = upsertUserProfile({
    id: body.id,
    city: body.city,
    monthlyRent: Number(body.monthlyRent),
    incomeLevel: body.incomeLevel,
    leaseType: body.leaseType,
    buildingAge: body.buildingAge,
    unitCount: body.unitCount
  });

  return NextResponse.json({ profile });
}
