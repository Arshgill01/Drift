import { NextResponse } from "next/server";
import { functionRegistry } from "@/lib/functions";

export async function GET() {
  const profile = await functionRegistry["get-user-profile"]();
  return NextResponse.json({ profile });
}
