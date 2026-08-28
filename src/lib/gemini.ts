import { IngestedProduct, BrandTone } from "../types";

const VALID_TONES: BrandTone[] = [
  "Gritty Authenticity",
  "Energetic Gen-Z / Fast-Paced",
  "Understated Premium / Editorial",
  "Warm Conversational / UGC Relatable",
  "Clinical Tech / High-Performance",
  "Cinematic Narrative"
];

export async function analyzeWebsiteWithGemini(
  url: string,
  rawTitle: string,
  rawDescription: string,
  rawSnippet: string
): Promise<Partial<IngestedProduct> | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const candidateModels = [
    process.env.GEMINI_MODEL || "gemini-3.6-flash",
    "gemini-3.5-flash",
    "gemini-1.5-flash"
  ];

  const promptText = `You are a premier marketing analyst and brand strategist.
Analyze this website and product:
- Target URL: ${url}
- Extracted Page Title: ${rawTitle}
- Meta Description: ${rawDescription}
- Page Text Snippet: ${rawSnippet.slice(0, 800)}

Task: Generate a comprehensive, highly accurate JSON analysis for this specific product or brand.
Strict Rules:
- "valueProps": 4 distinct, highly specific, compelling value propositions that this exact product offers. Do NOT use generic marketing phrases.
- "brandTone": Choose ONE from: "Gritty Authenticity", "Energetic Gen-Z / Fast-Paced", "Understated Premium / Editorial", "Warm Conversational / UGC Relatable", "Clinical Tech / High-Performance", "Cinematic Narrative".
- "targetAudience": Primary demographic, real pain points, resonance triggers, and tone affinity.
- "visualAesthetic": Realistic color palette hex codes matching the brand, lighting motif, camera style, and environmental setting.

Output STRICT JSON only:
{
  "productName": "...",
  "headline": "...",
  "summary": "...",
  "brandTone": "...",
  "valueProps": ["...", "...", "...", "..."],
  "targetAudience": {
    "primaryDemographic": "...",
    "corePainPoints": ["...", "..."],
    "resonanceTriggers": ["...", "..."],
    "toneAffinity": "..."
  },
  "visualAesthetic": {
    "colorPalette": ["#...", "#...", "#..."],
    "lightingMotif": "...",
    "cameraStyle": "...",
    "environmentalSetting": "...",
    "textureAndGrain": "..."
  }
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

      if (!res.ok) continue;

      const data = await res.json();
      const jsonText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (jsonText) {
        const parsed = JSON.parse(jsonText);
        return parsed;
      }
    } catch (err) {
      console.warn(`Gemini analysis error on ${model}:`, err);
    }
  }

  return null;
}

export async function enhancePromptWithGemini(
  productContext: string, 
  angle: string
): Promise<{ rawPrompt: string; dialogueScript: string; modelUsed: string } | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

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

      if (!res.ok) continue;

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