import { NextResponse } from "next/server";
import { getOrInitState } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const state = await getOrInitState();
    return NextResponse.json(state);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch state", details: String(error) }, { status: 500 });
  }
}
