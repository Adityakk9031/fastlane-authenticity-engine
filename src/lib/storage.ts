import fs from "fs";
import path from "path";
import os from "os";
import { ProjectState, IngestedProduct, ScenePrompt, VideoGeneration, CurationStatus, GenerationModel } from "../types";
import { scrapeProductFromUrl } from "./scraper";
import { generateAntiHomogenizedPrompts } from "./promptEngine";
import { createVideoGeneration } from "./videoEngine";

// Use OS tmp directory to support Vercel serverless read-only filesystem
const DB_PATH = path.join(os.tmpdir(), "fastlane_db_state.json");

// Global memory state for hot serverless lambdas
declare global {
  var __fastlane_state__: ProjectState | undefined;
}

function readDb(): ProjectState | null {
  if (globalThis.__fastlane_state__) {
    return globalThis.__fastlane_state__;
  }
  try {
    if (fs.existsSync(DB_PATH)) {
      const data = fs.readFileSync(DB_PATH, "utf8");
      const parsed = JSON.parse(data);
      globalThis.__fastlane_state__ = parsed;
      return parsed;
    }
  } catch (err) {
    console.warn("Notice: Using memory state (Serverless mode):", err);
  }
  return null;
}

function writeDb(state: ProjectState) {
  globalThis.__fastlane_state__ = state;
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(state, null, 2), "utf8");
  } catch (err) {
    // Graceful fallback for serverless readonly containers
    console.warn("Storage notice: Persisting in memory cache:", err);
  }
}

export async function getOrInitState(): Promise<ProjectState> {
  const existing = readDb();
  if (existing && existing.generations && existing.generations.length > 0) {
    return existing;
  }

  // Seed with benchmark products
  const ag1Product = await scrapeProductFromUrl("https://drinkag1.com");
  const ldProduct = await scrapeProductFromUrl("https://liquiddeath.com");
  const eightSleepProduct = await scrapeProductFromUrl("https://eightsleep.com");

  const ag1Prompts = await generateAntiHomogenizedPrompts(ag1Product, 2);
  const ldPrompts = await generateAntiHomogenizedPrompts(ldProduct, 2);
  const eightPrompts = await generateAntiHomogenizedPrompts(eightSleepProduct, 1);

  const allPrompts = [...ag1Prompts, ...ldPrompts, ...eightPrompts];
  const allProducts = [ag1Product, ldProduct, eightSleepProduct];

  const initialGenerations: VideoGeneration[] = [
    createVideoGeneration(ag1Product, ag1Prompts[0], "Veo 3 (DeepMind)"),
    createVideoGeneration(ag1Product, ag1Prompts[1], "Sora 2 Pro (OpenAI)"),
    createVideoGeneration(ldProduct, ldPrompts[0], "Flux 3 Video (Black Forest Labs)"),
    createVideoGeneration(ldProduct, ldPrompts[1], "Veo 3 (DeepMind)"),
    createVideoGeneration(eightSleepProduct, eightPrompts[0], "Sora 2 Pro (OpenAI)")
  ];

  initialGenerations[0].curationStatus = "APPROVED";
  initialGenerations[0].reviewedAt = new Date().toISOString();
  initialGenerations[0].reviewerNotes = "Micro-expressions are remarkably organic. Natural asymmetric smile and breath pacing eliminate robotic uncanny glaze.";

  const state: ProjectState = {
    id: "proj_fastlane_demo",
    name: "Anti-Gravity Next-Gen Content Studio",
    ingestedProducts: allProducts,
    prompts: allPrompts,
    generations: initialGenerations
  };

  writeDb(state);
  return state;
}

export async function addIngestedProduct(url: string): Promise<{ product: IngestedProduct; prompts: ScenePrompt[]; generations: VideoGeneration[] }> {
  const state = await getOrInitState();
  const product = await scrapeProductFromUrl(url);
  const prompts = await generateAntiHomogenizedPrompts(product, 3);
  
  const models: GenerationModel[] = ["Veo 3 (DeepMind)", "Sora 2 Pro (OpenAI)", "Flux 3 Video (Black Forest Labs)"];
  const newGenerations = prompts.map((prompt, idx) => 
    createVideoGeneration(product, prompt, models[idx % models.length])
  );

  state.ingestedProducts.unshift(product);
  state.prompts.unshift(...prompts);
  state.generations.unshift(...newGenerations);

  writeDb(state);
  return { product, prompts, generations: newGenerations };
}

export async function updateCurationStatus(
  generationId: string, 
  status: CurationStatus, 
  notes?: string
): Promise<VideoGeneration | null> {
  const state = await getOrInitState();
  const gen = state.generations.find(g => g.id === generationId);
  if (!gen) return null;

  gen.curationStatus = status;
  gen.reviewerNotes = notes || gen.reviewerNotes;
  gen.reviewedAt = new Date().toISOString();

  writeDb(state);
  return gen;
}

export async function createGenerationFromPrompt(
  promptId: string, 
  modelTarget: GenerationModel
): Promise<VideoGeneration | null> {
  const state = await getOrInitState();
  const prompt = state.prompts.find(p => p.id === promptId);
  if (!prompt) return null;

  const product = state.ingestedProducts.find(p => p.id === prompt.ingestedProductId);
  if (!product) return null;

  const newGen = createVideoGeneration(product, prompt, modelTarget);
  state.generations.unshift(newGen);

  writeDb(state);
  return newGen;
}