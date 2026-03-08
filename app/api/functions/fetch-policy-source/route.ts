import { NextResponse } from "next/server";
import { functionRegistry } from "@/lib/functions";

export async function POST(request: Request) {
  const body = (await request.json()) as { url?: string; controlledText?: string };
  const result = await functionRegistry["fetch-policy-source"](body);
  return NextResponse.json(result);
}
