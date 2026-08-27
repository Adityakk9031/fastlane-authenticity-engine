import { NextRequest, NextResponse } from "next/server";
import { createGenerationFromPrompt } from "@/lib/storage";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { promptId, modelTarget } = body;

    if (!promptId) {
      return NextResponse.json({ error: "promptId is required" }, { status: 400 });
    }

    const generation = await createGenerationFromPrompt(promptId, modelTarget || "Veo 3 (DeepMind)");
    if (!generation) {
      return NextResponse.json({ error: "Prompt or product not found" }, { status: 404 });
    }

    return NextResponse.json({ generation });
  } catch (error) {
    return NextResponse.json({ error: "Failed to render video", details: String(error) }, { status: 500 });
  }
}
