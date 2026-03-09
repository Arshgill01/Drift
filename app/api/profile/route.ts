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
  const body = (await request.json()) as Partial<UserProfile>;

  if (typeof body.city !== "string" || typeof body.id !== "string") {
    return NextResponse.json({ error: "Invalid profile payload" }, { status: 400 });
  }

  const current = getUserProfile(body.id);
  const profile = upsertUserProfile({
    id: body.id,
    city: body.city,
    monthlyRent: Number(body.monthlyRent ?? current.monthlyRent),
    incomeLevel: body.incomeLevel ?? current.incomeLevel,
    leaseType: body.leaseType ?? current.leaseType,
    buildingAge: body.buildingAge ?? current.buildingAge,
    unitCount: body.unitCount ?? current.unitCount
  });

  return NextResponse.json({ profile });
}
