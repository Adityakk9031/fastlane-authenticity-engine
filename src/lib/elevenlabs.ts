export async function synthesizeSpeechWithElevenLabs(
  text: string, 
  voiceId: string = "21m00Tcm4TlvDq8ikWAM" // Rachel / default
): Promise<{ audioUrl?: string; success: boolean }> {
  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) return { success: false };

  try {
    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
      method: "POST",
      headers: {
        "xi-api-key": apiKey,
        "Content-Type": "application/json",
        "Accept": "audio/mpeg"
      },
      body: JSON.stringify({
        text: text.replace(/\[.*?\]/g, ""), // clean breath tags for standard TTS or keep for v2.5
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
      return { success: false };
    }

    // In a real buffer flow, return base64 or audio blob
    return { success: true };
  } catch (err) {
    console.warn("ElevenLabs TTS call failed:", err);
    return { success: false };
  }
}