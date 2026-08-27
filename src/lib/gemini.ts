export async function enhancePromptWithGemini(
  productContext: string, 
  angle: string
): Promise<{ rawPrompt: string; dialogueScript: string } | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const model = process.env.GEMINI_MODEL || "gemini-3.6-flash";
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const promptText = `You are a world-class cinematic video & audio director.
Product Context: ${productContext}
Narrative Angle: ${angle}

Task: Output a JSON object with:
1. "rawPrompt": A hyper-realistic 9:16 vertical video prompt specifying physical camera kinematics (35mm handheld, lighting physics), facial micro-expressions (eye saccades, asymmetric smile, brow twitch), and natural skin texture.
2. "dialogueScript": A unique, highly specific 3-sentence conversational script tailored exclusively to this product (mentioning its unique benefits and pain points). Include natural breath cues like [breath] and [slight pause].

Format your response as strict JSON:
{
  "rawPrompt": "...",
  "dialogueScript": "..."
}`;

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: promptText }] }],
        generationConfig: { responseMimeType: "application/json" }
      })
    });

    if (!res.ok) {
      console.warn(`Gemini (${model}) API error:`, res.status);
      return null;
    }

    const data = await res.json();
    const jsonText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (jsonText) {
      return JSON.parse(jsonText);
    }
  } catch (err) {
    console.warn("Gemini JSON parse/fetch failed:", err);
  }
  return null;
}