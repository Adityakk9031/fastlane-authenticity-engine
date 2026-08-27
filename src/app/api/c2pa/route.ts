import { NextRequest, NextResponse } from "next/server";
import { getOrInitState } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const generationId = searchParams.get("generationId");

    const state = await getOrInitState();
    if (generationId) {
      const gen = state.generations.find(g => g.id === generationId);
      if (!gen) return NextResponse.json({ error: "Generation not found" }, { status: 404 });
      return NextResponse.json({ c2pa: gen.c2paMetadata });
    }

    return NextResponse.json({
      activeStandard: "C2PA Coalition for Content Provenance and Authenticity v2.1",
      complianceStatus: "ACTIVE_PROVENANCE_SIGNING",
      supportedModels: ["Veo 3", "Sora 2 Pro", "Flux 3 Video", "ElevenLabs v2.5"]
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to retrieve C2PA metadata", details: String(error) }, { status: 500 });
  }
}
