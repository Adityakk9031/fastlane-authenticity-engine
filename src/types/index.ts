export type BrandTone = 
  | "Gritty Authenticity"
  | "Energetic Gen-Z / Fast-Paced"
  | "Understated Premium / Editorial"
  | "Warm Conversational / UGC Relatable"
  | "Clinical Tech / High-Performance"
  | "Cinematic Narrative";

export interface TargetAudience {
  primaryDemographic: string;
  corePainPoints: string[];
  resonanceTriggers: string[];
  toneAffinity: string;
}

export interface VisualAesthetic {
  colorPalette: string[];
  lightingMotif: string;
  cameraStyle: string;
  environmentalSetting: string;
  textureAndGrain: string;
}

export interface IngestedProduct {
  id: string;
  url: string;
  productName: string;
  headline: string;
  summary: string;
  brandTone: BrandTone;
  valueProps: string[];
  targetAudience: TargetAudience;
  visualAesthetic: VisualAesthetic;
  ingestedAt: string;
}

export interface MicroExpressionCue {
  timestampSec: number;
  feature: "eye_saccade" | "asymmetrical_smile" | "subtle_brow_furrow" | "natural_blink" | "breath_pause" | "head_tilt_saccade";
  intensity: number; // 0.0 - 1.0
  description: string;
  naturalnessWeight: number;
}

export interface CinematicShot {
  shotNumber: number;
  durationSec: number;
  cameraMovement: string; // e.g. "Slow handheld lateral drift, 35mm f/1.8 shallow DoF"
  lightingPhysics: string; // e.g. "Natural golden hour backlight with subtle volumetric haze"
  sceneAction: string;
  actorDirection: string;
  microExpressions: MicroExpressionCue[];
  dialogueLine?: string;
}

export interface VoiceProfile {
  voiceId: string;
  voiceName: string;
  accent: string; // e.g., "Pacific Northwest Casual", "Brooklyn Creative", "London Founder", "Austin Hustler"
  gender: "Female" | "Male" | "Non-Binary";
  ageRange: string;
  stability: number; // 0.3 - 0.6 for ultra-natural vocal wobble and breath
  styleExaggeration: number;
  conversationalCadence: "Relaxed & Pensive" | "Fast & Punchy" | "Intimate & Whispery" | "Enthusiastic Natural";
  breathMarksEnabled: boolean;
}

export interface ScenePrompt {
  id: string;
  ingestedProductId: string;
  variationIndex: number;
  title: string;
  narrativeAngle: string;
  entropyScore: number; // 0-100: Degree of anti-homogenization & prompt divergence
  antiTemplateRulesApplied: string[];
  shotList: CinematicShot[];
  audioScript: string;
  voiceProfile: VoiceProfile;
  rawVeoPrompt: string;
  rawSoraPrompt: string;
  createdAt: string;
}

export type GenerationModel = "Veo 3 (DeepMind)" | "Sora 2 Pro (OpenAI)" | "Flux 3 Video (Black Forest Labs)";

export interface AuthenticityMetrics {
  authenticityScore: number; // 0 - 100
  uncannyValleyRisk: number; // 0 - 100 (Lower is better)
  microExpressionScore: number; // 0 - 100 (Natural facial dynamics)
  homogenizationIndex: number; // 0 - 100 (100 = completely non-templated)
  lipSyncAccuracy: number; // 0 - 100
  temporalConsistency: number; // 0 - 100
  skinTextureRealism: number; // 0 - 100
}

export interface C2PAMetadata {
  claimGenerator: string;
  aiTransparencyLabel: string;
  watermarkHash: string;
  complianceStandard: string;
  creationTimestamp: string;
  generatorModels: {
    video: string;
    audio: string;
    script: string;
  };
  provenanceAssertions: {
    label: string;
    value: string;
  }[];
}

export type CurationStatus = "NEEDS_REVIEW" | "APPROVED" | "REJECTED" | "FLAGGED_FOR_REGEN";

export interface VideoGeneration {
  id: string;
  projectId: string;
  scenePromptId: string;
  scenePrompt: ScenePrompt;
  productInfo: IngestedProduct;
  modelTarget: GenerationModel;
  status: "QUEUED" | "RENDERING" | "READY" | "ERROR";
  renderProgress: number; // 0 - 100
  videoUrl: string;
  legacyComparisonVideoUrl?: string; // For side-by-side template-remix comparison
  thumbnailUrl: string;
  durationSeconds: number;
  aspectRatio: "9:16" | "16:9" | "1:1";
  resolution: "1080x1920" | "4K Vertical";
  metrics: AuthenticityMetrics;
  curationStatus: CurationStatus;
  reviewerNotes?: string;
  reviewedAt?: string;
  c2paMetadata: C2PAMetadata;
  createdAt: string;
}

export interface ProjectState {
  id: string;
  name: string;
  ingestedProducts: IngestedProduct[];
  prompts: ScenePrompt[];
  generations: VideoGeneration[];
}
