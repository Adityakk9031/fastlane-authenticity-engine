import { NextRequest, NextResponse } from "next/server";
import { generateAntiHomogenizedPrompts } from "@/lib/promptEngine";
import { getOrInitState } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { productId, count } = body;

    const state = await getOrInitState();
    const product = state.ingestedProducts.find(p => p.id === productId);

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const newPrompts = await generateAntiHomogenizedPrompts(product, count || 3);
    state.prompts.unshift(...newPrompts);

    return NextResponse.json({ prompts: newPrompts });
  } catch (error) {
    return NextResponse.json({ error: "Failed to generate prompts", details: String(error) }, { status: 500 });
  }
}