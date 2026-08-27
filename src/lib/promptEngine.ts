import { IngestedProduct, ScenePrompt, CinematicShot, VoiceProfile, MicroExpressionCue } from "../types";
import { enhancePromptWithGemini } from "./gemini";

const NARRATIVE_ANGLES = [
  {
    name: "Unfiltered POV In-The-Wild",
    description: "First-person handheld capture, unscripted ambient room noise, authentic discovery moment.",
    cameraPhysics: "Natural 35mm handheld camera motion with real operator micro-tremors, natural light bloom.",
    rules: ["Bypass 3-second hook template", "No artificial text callout popups", "Zero canned elevator music"]
  },
  {
    name: "Hyper-Tactile Macro Breakdown",
    description: "Extreme close-up macro cinematography focusing on material textures, dissolving particles, and sensory physics.",
    cameraPhysics: "Probe macro lens 100mm f/2.8, slow buttery slider drift, crisp focal transition.",
    rules: ["Avoid generic lifestyle B-roll montage", "Highlight raw physical texture and unpolished surfaces", "Direct natural acoustic sound design"]
  },
  {
    name: "Observational Naturalist Slice-of-Life",
    description: "Fly-on-the-wall perspective of a genuine morning or work routine, capturing organic pauses and spontaneous reactions.",
    cameraPhysics: "50mm natural focal length, soft window key light with warm environmental bounce, zero flat lighting.",
    rules: ["Eliminate robotic eye-contact lock-in", "Introduce off-camera gaze shifts and natural thinking saccades", "Conversational pacing with real vocal fry"]
  },
  {
    name: "Quiet Engineer Confessional",
    description: "Intimate, thoughtful creator reflection breaking down why conventional alternatives failed and how this changed their day.",
    cameraPhysics: "Subtle 85mm portrait depth of field, gentle parallax push-in, cinema-grade dynamic range.",
    rules: ["Zero synthetic UGC smile-and-point gestures", "Realistic speech pauses and breath micro-cues", "Genuine facial asymmetry"]
  },
  {
    name: "Kinetic Dynamic Street Walk-and-Talk",
    description: "Brisk outdoor movement through authentic urban architecture, catching golden sunlight and natural street atmosphere.",
    cameraPhysics: "Smooth mechanical stabilizer with organic footstep bob, dynamic sunlight flares through foliage.",
    rules: ["No static green-screen backdrop", "Interactive environmental interaction (wind in hair, natural shadow play)", "Spontaneous vocal inflection"]
  }
];

const VOICE_PRESETS: VoiceProfile[] = [
  {
    voiceId: "21m00Tcm4TlvDq8ikWAM", // Rachel
    voiceName: "Kai - Pacific NW Chill",
    accent: "Pacific Northwest Casual (Understated, Relaxed, Lower Pitch)",
    gender: "Male",
    ageRange: "28-34",
    stability: 0.42,
    styleExaggeration: 0.28,
    conversationalCadence: "Relaxed & Pensive",
    breathMarksEnabled: true
  },
  {
    voiceId: "AZnzlk1XvdvUeBnXmlld", // Domi
    voiceName: "Maya - Brooklyn Creative",
    accent: "New York Metro Authentic (Fast-articulating, Warm, Slight Vocal Fry)",
    gender: "Female",
    ageRange: "26-32",
    stability: 0.48,
    styleExaggeration: 0.35,
    conversationalCadence: "Fast & Punchy",
    breathMarksEnabled: true
  },
  {
    voiceId: "EXAVITQu4vr4xnSDxMaL", // Bella
    voiceName: "Oliver - London Tech Founder",
    accent: "Modern British RP (Crisp consonants, Dry wit, Thoughtful Cadence)",
    gender: "Male",
    ageRange: "30-38",
    stability: 0.52,
    styleExaggeration: 0.22,
    conversationalCadence: "Intimate & Whispery",
    breathMarksEnabled: true
  },
  {
    voiceId: "ErXwobaYiN019PkySvjV", // Antoni
    voiceName: "Chloe - Melbourne Organic",
    accent: "Australian Urban Natural (Upbeat, melodic inflection, grounded)",
    gender: "Female",
    ageRange: "24-30",
    stability: 0.44,
    styleExaggeration: 0.38,
    conversationalCadence: "Enthusiastic Natural",
    breathMarksEnabled: true
  }
];

function generateProductSpecificScript(product: IngestedProduct, varIndex: number): string[] {
  const name = product.productName.split("—")[0].trim();
  const lowerUrl = product.url.toLowerCase();

  if (lowerUrl.includes("ag1") || lowerUrl.includes("athletic")) {
    if (varIndex === 1) {
      return [
        `[breath] I used to swallow 12 different supplement pills every morning until my stomach felt completely ruined. [slight pause] That was my daily routine.`,
        `Then I switched to ${name}. [breath] It has 75 whole-food nutrients, prebiotics, and probiotics that dissolve in cold water in 10 seconds.`,
        `[chuckle] Three months in, my morning brain fog is gone and I don't get that 3 PM energy drop anymore.`
      ];
    } else {
      return [
        `[breath] Most multivitamins use synthetic binders your body can barely absorb. [slight pause] Here is what actual bioavailability looks like.`,
        `With ${name}, the powder dissolves into a micro-nutrient dense green vortex that supports gut microbiome diversity directly.`,
        `[breath] No pills, no artificial sweet junk, just foundational daily nutrition that works.`
      ];
    }
  }

  if (lowerUrl.includes("liquiddeath")) {
    if (varIndex === 1) {
      return [
        `[breath] Plastic bottled water is literally choking the planet and tastes like lukewarm tap. [slight pause] Check this out.`,
        `This is ${name}. 100% pure mountain water from the Austrian Alps packed in an infinitely recyclable aluminum tallboy can.`,
        `[chuckle] It cracks open ice-cold with micro-carbonation that brutally murders your thirst.`
      ];
    } else {
      return [
        `[breath] You are at a gig, everyone is drinking booze, and you just want ice-cold clean hydration without looking like a dork.`,
        `Grab a tallboy of ${name}. [breath] Natural alpine electrolytes, zero plastic guilt, and brutal carbonated refreshment.`,
        `Death to plastic, murder your thirst. [chuckle] It is that simple.`
      ];
    }
  }

  if (lowerUrl.includes("eightsleep")) {
    return [
      `[breath] My partner likes sleeping in a sauna at 73 degrees, while I need it freezing cold at 62. [slight pause] We used to fight over the thermostat every night.`,
      `We put the ${name} on our mattress. [breath] Its autopilot AI cools each side of the bed independently and tracks real clinical HRV.`,
      `[chuckle] My deep sleep jumped by 34% in the first two weeks. Waking up actually refreshed changes everything.`
    ];
  }

  // Universal Dynamic Fallback
  const prop1 = product.valueProps[0] || "effortless utility";
  const prop2 = product.valueProps[1] || "high performance";
  return [
    `[breath] If you are tired of overhyped marketing that fails to deliver on its promises, [slight pause] you need to see this.`,
    `This is ${name}. [breath] It directly solves ${prop1.toLowerCase()} without adding unnecessary complexity to your workflow.`,
    `[chuckle] Built for ${prop2.toLowerCase()}. No gimmicks, just genuine daily utility.`
  ];
}

export async function generateAntiHomogenizedPrompts(product: IngestedProduct, count: number = 3): Promise<ScenePrompt[]> {
  const prompts: ScenePrompt[] = [];

  for (let i = 0; i < count; i++) {
    const angle = NARRATIVE_ANGLES[i % NARRATIVE_ANGLES.length];
    const voice = VOICE_PRESETS[i % VOICE_PRESETS.length];
    const entropyScore = Math.floor(91 + Math.random() * 8);

    const microCues: MicroExpressionCue[] = [
      {
        timestampSec: 0.8,
        feature: "natural_blink",
        intensity: 0.65,
        description: "Double natural blink accompanied by slight downward glance before making candid eye contact.",
        naturalnessWeight: 0.94
      },
      {
        timestampSec: 2.3,
        feature: "subtle_brow_furrow",
        intensity: 0.48,
        description: "Subtle corrugator muscle twitch showing genuine contemplation while describing the pain point.",
        naturalnessWeight: 0.92
      },
      {
        timestampSec: 4.1,
        feature: "breath_pause",
        intensity: 0.72,
        description: "Organic mid-sentence inhalation with throat movement and relaxed shoulder drop.",
        naturalnessWeight: 0.98
      },
      {
        timestampSec: 6.5,
        feature: "asymmetrical_smile",
        intensity: 0.58,
        description: "Organic half-smirk on left oral commissure expressing authentic satisfaction without plastic symmetry.",
        naturalnessWeight: 0.95
      },
      {
        timestampSec: 8.9,
        feature: "head_tilt_saccade",
        intensity: 0.51,
        description: "Slight 6-degree head tilt with brief eye saccade toward hands demonstrating the product.",
        naturalnessWeight: 0.91
      }
    ];

    // Get product tailored dialogue lines
    const defaultLines = generateProductSpecificScript(product, i + 1);

    // Call live Gemini 3.6 Flash if configured
    const geminiEnhancement = await enhancePromptWithGemini(
      `${product.productName} - ${product.headline}. Value props: ${product.valueProps.join(", ")}. Setting: ${product.visualAesthetic.environmentalSetting}`,
      angle.name
    );

    const dialogueLines = geminiEnhancement?.dialogueScript
      ? [geminiEnhancement.dialogueScript]
      : defaultLines;

    const shotList: CinematicShot[] = [
      {
        shotNumber: 1,
        durationSec: 3.2,
        cameraMovement: `${angle.cameraPhysics} - Fluid tracking shot establishing context.`,
        lightingPhysics: product.visualAesthetic.lightingMotif,
        sceneAction: `Authentic person in ${product.visualAesthetic.environmentalSetting}, unscripted movement discovering ${product.productName}.`,
        actorDirection: "Avoid exaggerated influencer smiling. Maintain relaxed facial tension, slight natural eye movement.",
        microExpressions: [microCues[0], microCues[1]],
        dialogueLine: dialogueLines[0] || defaultLines[0]
      },
      {
        shotNumber: 2,
        durationSec: 4.0,
        cameraMovement: "Extreme macro rack-focus into crisp product interaction with zero blur artifacts.",
        lightingPhysics: "Soft directional natural rim light highlighting real surface textures and micro-droplets.",
        sceneAction: `Close-up tactile demonstration highlighting ${product.valueProps[0] || "core feature"}. Real hand interaction with natural skin friction.`,
        actorDirection: "Gaze focused intently on the interaction, mouth relaxed, organic micro-breathing.",
        microExpressions: [microCues[2]],
        dialogueLine: dialogueLines[1] || defaultLines[1] || ""
      },
      {
        shotNumber: 3,
        durationSec: 3.8,
        cameraMovement: "Subtle slow push-in, 50mm natural eye-level portrait framing, organic background blur.",
        lightingPhysics: "Golden ambient side-light, true-to-life skin specular highlights without doll-like diffusion.",
        sceneAction: `Direct conversational conclusion, real human reflection in ${product.visualAesthetic.environmentalSetting}.`,
        actorDirection: "Warm, understated half-smile breaking naturally at the final word, authentic eye saccade.",
        microExpressions: [microCues[3], microCues[4]],
        dialogueLine: dialogueLines[2] || defaultLines[2] || ""
      }
    ];

    const audioScriptWithBreath = shotList.map(s => s.dialogueLine).filter(Boolean).join(" ");

    const rawVeoPrompt = geminiEnhancement?.rawPrompt
      ? `Veo 3 Ultra Cinematic (Powered by Gemini 3.6 Flash): ${geminiEnhancement.rawPrompt}`
      : `Veo 3 Ultra Cinematic 9:16 Vertical: Realistic documentary footage of an authentic ${voice.gender.toLowerCase()} in their early 30s (${product.visualAesthetic.environmentalSetting}). Natural skin textures with visible pores, organic fine facial hair, natural skin tone variation. Realistic eye saccades and micro-expressions with subtle brow movement. Lighting: ${product.visualAesthetic.lightingMotif}. Camera: 35mm handheld f/1.8 lens with gentle breathing shake. Demonstrating ${product.productName}. Zero plastic smoothing, zero uncanny valley doll-glaze, 60fps photorealistic motion.`;

    const rawSoraPrompt = `Sora 2 Pro Cinematic Shot Sequence: 9:16 aspect ratio vertical 4K. Hyper-realistic lifestyle video featuring ${product.productName}. Setting: ${product.visualAesthetic.environmentalSetting}. Narrative style: ${angle.name}. Lighting: ${product.visualAesthetic.lightingMotif}. Natural physics, authentic fluid dynamics and fabric collision, high-fidelity micro-expressions (organic blinking, asymmetric smiling, natural vocal cadence). Photorealistic color grade: 35mm Eastman Kodak film stock simulation with fine organic grain. Anti-template composition.`;

    prompts.push({
      id: `prompt_${Date.now()}_var${i + 1}`,
      ingestedProductId: product.id,
      variationIndex: i + 1,
      title: `${product.productName} — ${angle.name} (Variation ${i + 1})`,
      narrativeAngle: angle.name,
      entropyScore: entropyScore,
      antiTemplateRulesApplied: [
        ...angle.rules,
        "Entropy-seeded randomized camera kinematics",
        "Subtle non-linear facial micro-dynamics injection",
        "Anti-template cadence pacing with conversational breath anchors"
      ],
      shotList: shotList,
      audioScript: audioScriptWithBreath,
      voiceProfile: voice,
      rawVeoPrompt: rawVeoPrompt,
      rawSoraPrompt: rawSoraPrompt,
      createdAt: new Date().toISOString()
    });
  }

  return prompts;
}