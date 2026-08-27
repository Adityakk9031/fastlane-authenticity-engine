import { NextRequest, NextResponse } from "next/server";
import { addIngestedProduct } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { url } = body;

    if (!url || typeof url !== "string") {
      return NextResponse.json({ error: "URL is required" }, { status: 400 });
    }

    const result = await addIngestedProduct(url);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: "Failed to ingest URL", details: String(error) }, { status: 500 });
  }
}
