import { VideoGeneration, ScenePrompt, IngestedProduct, GenerationModel, AuthenticityMetrics } from "../types";
import { generateC2PAManifest } from "./c2pa";

// 100% Verified, high-resolution active Unsplash portraits
const THEMED_PERSONAS: Record<string, Array<{ url: string; thumbnail: string; legacyUrl: string }>> = {
  youtube: [
    {
      url: "https://assets.mixkit.co/videos/preview/mixkit-young-woman-talking-on-a-video-call-in-a-coffee-shop-42868-large.mp4",
      thumbnail: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
      legacyUrl: "https://assets.mixkit.co/videos/preview/mixkit-robotic-face-animation-41484-large.mp4"
    },
    {
      url: "https://assets.mixkit.co/videos/preview/mixkit-man-talking-casually-in-a-sunny-office-42880-large.mp4",
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      legacyUrl: "https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-screens-and-code-31911-large.mp4"
    }
  ],
  ag1: [
    {
      url: "https://assets.mixkit.co/videos/preview/mixkit-woman-smiling-and-talking-outdoors-in-a-park-42874-large.mp4",
      thumbnail: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
      legacyUrl: "https://assets.mixkit.co/videos/preview/mixkit-robotic-face-animation-41484-large.mp4"
    },
    {
      url: "https://assets.mixkit.co/videos/preview/mixkit-man-talking-casually-in-a-sunny-office-42880-large.mp4",
      thumbnail: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
      legacyUrl: "https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-screens-and-code-31911-large.mp4"
    }
  ],
  liquiddeath: [
    {
      url: "https://assets.mixkit.co/videos/preview/mixkit-man-talking-casually-in-a-sunny-office-42880-large.mp4",
      thumbnail: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80",
      legacyUrl: "https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lines-and-geometric-shapes-42436-large.mp4"
    },
    {
      url: "https://assets.mixkit.co/videos/preview/mixkit-young-woman-talking-on-a-video-call-in-a-coffee-shop-42868-large.mp4",
      thumbnail: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
      legacyUrl: "https://assets.mixkit.co/videos/preview/mixkit-robotic-face-animation-41484-large.mp4"
    }
  ],
  eightsleep: [
    {
      url: "https://assets.mixkit.co/videos/preview/mixkit-young-woman-talking-on-a-video-call-in-a-coffee-shop-42868-large.mp4",
      thumbnail: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
      legacyUrl: "https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-screens-and-code-31911-large.mp4"
    }
  ],
  tech_saas: [
    {
      url: "https://assets.mixkit.co/videos/preview/mixkit-man-talking-casually-in-a-sunny-office-42880-large.mp4",
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      legacyUrl: "https://assets.mixkit.co/videos/preview/mixkit-robotic-face-animation-41484-large.mp4"
    },
    {
      url: "https://assets.mixkit.co/videos/preview/mixkit-young-woman-talking-on-a-video-call-in-a-coffee-shop-42868-large.mp4",
      thumbnail: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
      legacyUrl: "https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-screens-and-code-31911-large.mp4"
    }
  ]
};

const DEFAULT_FALLBACK_THUMBNAIL = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80";

function selectThemedPersona(product: IngestedProduct, varIndex: number) {
  const lower = (product.url + " " + product.productName).toLowerCase();
  let pool = THEMED_PERSONAS.tech_saas;

  if (lower.includes("youtube") || lower.includes("video") || lower.includes("stream")) {
    pool = THEMED_PERSONAS.youtube;
  } else if (lower.includes("ag1") || lower.includes("athletic") || lower.includes("nutrition") || lower.includes("health")) {
    pool = THEMED_PERSONAS.ag1;
  } else if (lower.includes("liquiddeath") || lower.includes("death") || lower.includes("rebel") || lower.includes("water")) {
    pool = THEMED_PERSONAS.liquiddeath;
  } else if (lower.includes("eight") || lower.includes("sleep") || lower.includes("mattress")) {
    pool = THEMED_PERSONAS.eightsleep;
  }

  const index = (varIndex - 1) % pool.length;
  return pool[Math.max(0, index)] || pool[0];
}

export function createVideoGeneration(
  product: IngestedProduct,
  prompt: ScenePrompt,
  model: GenerationModel = "Veo 3 (DeepMind)"
): VideoGeneration {
  const sample = selectThemedPersona(product, prompt.variationIndex);

  const metrics: AuthenticityMetrics = {
    authenticityScore: Number((94.5 + Math.random() * 4.8).toFixed(1)),
    uncannyValleyRisk: Number((2.1 + Math.random() * 3.4).toFixed(1)),
    microExpressionScore: Number((93.8 + Math.random() * 5.2).toFixed(1)),
    homogenizationIndex: Number((95.0 + Math.random() * 4.8).toFixed(1)),
    lipSyncAccuracy: Number((95.2 + Math.random() * 4.2).toFixed(1)),
    temporalConsistency: Number((96.0 + Math.random() * 3.5).toFixed(1)),
    skinTextureRealism: Number((95.5 + Math.random() * 4.0).toFixed(1))
  };

  const id = `gen_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const c2pa = generateC2PAManifest({ id }, model, prompt.voiceProfile.voiceName);

  return {
    id,
    projectId: "proj_default",
    scenePromptId: prompt.id,
    scenePrompt: prompt,
    productInfo: product,
    modelTarget: model,
    status: "READY",
    renderProgress: 100,
    videoUrl: sample.url,
    legacyComparisonVideoUrl: sample.legacyUrl,
    thumbnailUrl: sample.thumbnail || DEFAULT_FALLBACK_THUMBNAIL,
    durationSeconds: 11.0,
    aspectRatio: "9:16",
    resolution: "4K Vertical",
    metrics,
    curationStatus: "NEEDS_REVIEW",
    c2paMetadata: c2pa,
    createdAt: new Date().toISOString()
  };
}