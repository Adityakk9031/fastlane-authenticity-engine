import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const { text, voiceId } = await req.json();
    const apiKey = process.env.ELEVENLABS_API_KEY;

    if (!apiKey || !text) {
      return NextResponse.json({ error: "Missing API key or text" }, { status: 400 });
    }

    const selectedVoice = voiceId || "21m00Tcm4TlvDq8ikWAM";
    const cleanText = text
      .replace(/\[breath\]/g, "... ")
      .replace(/\[slight pause\]/g, ", ")
      .replace(/\[chuckle\]/g, " ")
      .replace(/\[.*?\]/g, "");

    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${selectedVoice}`, {
      method: "POST",
      headers: {
        "xi-api-key": apiKey,
        "Content-Type": "application/json",
        "Accept": "audio/mpeg"
      },
      body: JSON.stringify({
        text: cleanText,
        model_id: "eleven_multilingual_v2",
        voice_settings: {
          stability: 0.42,
          similarity_boost: 0.85,
          style: 0.35,
          use_speaker_boost: true
        }
      })
    });

    if (!response.ok) {
      console.warn("ElevenLabs TTS status error:", response.status);
      return NextResponse.json({ error: "ElevenLabs synthesis failed", status: response.status }, { status: 500 });
    }

    const audioBuffer = await response.arrayBuffer();
    return new NextResponse(audioBuffer, {
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Length": audioBuffer.byteLength.toString()
      }
    });
  } catch (error) {
    console.error("TTS generation error:", error);
    return NextResponse.json({ error: "Failed to generate audio" }, { status: 500 });
  }
}