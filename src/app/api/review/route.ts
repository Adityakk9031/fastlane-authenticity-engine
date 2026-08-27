import { NextRequest, NextResponse } from "next/server";
import { updateCurationStatus } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { generationId, status, notes } = body;

    if (!generationId || !status) {
      return NextResponse.json({ error: "generationId and status are required" }, { status: 400 });
    }

    const updated = await updateCurationStatus(generationId, status, notes);
    if (!updated) {
      return NextResponse.json({ error: "Generation not found" }, { status: 404 });
    }

    return NextResponse.json({ generation: updated });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update review", details: String(error) }, { status: 500 });
  }
}
