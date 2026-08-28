export async function enhancePromptWithGemini(
  productContext: string, 
  angle: string
): Promise<{ rawPrompt: string; dialogueScript: string; modelUsed: string } | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("Gemini API key missing in environment.");
    return null;
  }

  const candidateModels = [
    process.env.GEMINI_MODEL || "gemini-3.6-flash",
    "gemini-3.5-flash",
    "gemini-1.5-flash"
  ];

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

  for (const model of candidateModels) {
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: promptText }] }],
          generationConfig: { responseMimeType: "application/json" }
        })
      });

      if (!res.ok) {
        console.warn(`Gemini (${model}) returned status ${res.status}, attempting fallback...`);
        continue;
      }

      const data = await res.json();
      const jsonText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (jsonText) {
        const parsed = JSON.parse(jsonText);
        return {
          rawPrompt: parsed.rawPrompt,
          dialogueScript: parsed.dialogueScript,
          modelUsed: model
        };
      }
    } catch (err) {
      console.warn(`Gemini error on ${model}:`, err);
    }
  }

  return null;
}