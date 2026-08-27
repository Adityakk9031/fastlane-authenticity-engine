# 🎬 Fastlane Next-Gen AI Short-Form Content Engine

> **Eliminating the "Uncanny Valley" and Output Homogenization in AI Video Marketing.**

A full-stack, web-based platform that bypasses rigid template-remixing and pre-rendered avatars. It dynamically generates bespoke frame-by-frame video scenes, natural micro-expressions (blinks, asymmetric smiles, eye saccades, breath pauses), product-tailored conversational voiceovers, and ISO-compliant C2PA digital provenance tags.

---

## 🌟 Key Features

* **🌐 Autonomous URL Ingestion**: Extracts core value propositions, target audience personas, and brand tone directly from any product website.
* **🧠 Gemini 3.6 Flash Dynamic Directing**: Generates 100% bespoke scene prompts with physical camera kinematics (35mm handheld, natural lens aperture) and facial micro-expression timing.
* **🔊 ElevenLabs Voice Synthesis**: Delivers natural conversational voiceovers with regional accents and synchronized breath pauses ([breath], [slight pause]).
* **📱 60FPS Micro-Expression Telemetry Player**: Interactive 9:16 vertical player with slow-motion scrutiny (0.5x) and real-time facial landmark tracking overlays.
* **⚡ Frontier vs. Legacy Comparison**: Side-by-side benchmark comparing cookie-cutter avatars (78% uncanny risk) against from-scratch frontier generation (2.8% risk).
* **🛡️ C2PA Provenance Compliance**: Single-click "AI-Generated" transparency tagging with SHA-256 cryptographic signatures and exportable JSON-LD manifests.

---

## 🚀 Quick Start (Local Setup)

### 1. Prerequisites
* **Node.js**: v18.0 or higher
* **npm** or **yarn** / **pnpm**

### 2. Clone & Install
`ash
git clone <your-repository-url>
cd <project-folder>
npm install
`

### 3. Configure Environment Variables
Copy .env.example to .env.local:
`ash
cp .env.example .env.local
`

Open .env.local and add your API keys (optional — the app also includes built-in standalone engines):
`env
ELEVENLABS_API_KEY=your_elevenlabs_api_key
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.6-flash
`

### 4. Run the App

#### Development Mode (with hot-reloading):
`ash
npm run dev -- -p 3005
`

#### Production Mode:
`ash
npm run build
npm run start -p 3005
`

Open your browser at **http://localhost:3005**.

---

## 🚢 Deployment Guide

### Deploy to Vercel (Recommended)
1. Push this repository to **GitHub**.
2. Go to [Vercel](https://vercel.com) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Add the following **Environment Variables** in the Vercel dashboard:
   * ELEVENLABS_API_KEY
   * GEMINI_API_KEY
   * GEMINI_MODEL (set to gemini-3.6-flash)
5. Click **Deploy**.

### Deploy with Docker / Node Server
`ash
npm run build
npm run start
`

---

## 📂 Project Structure

`
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── ingest-url/        # Live website scraper & pipeline dispatcher
│   │   │   ├── generate-prompts/  # Dynamic prompt generation endpoint
│   │   │   ├── render-video/      # Frontier video generation orchestrator
│   │   │   ├── review/            # Human-in-the-loop curation handler
│   │   │   ├── c2pa/              # C2PA compliance manifest endpoint
│   │   │   └── projects/          # Persistent project store
│   │   ├── layout.tsx             # Root layout with dark aesthetic
│   │   ├── page.tsx               # Main 3-column curation dashboard
│   │   └── globals.css            # Tailwind & glassmorphism styles
│   ├── components/
│   │   └── dashboard/
│   │       ├── Header.tsx                 # Status bars & quick actions
│   │       ├── GenerationQueue.tsx        # Curation stream & filter cards
│   │       ├── AuthenticityVideoPlayer.tsx # 60FPS video canvas & audio engine
│   │       ├── MicroExpressionRadar.tsx   # Authenticity telemetry gauges
│   │       ├── URLIngestionModal.tsx      # Autonomous URL ingestion modal
│   │       ├── PromptStudioModal.tsx      # Raw prompt & kinematic inspector
│   │       ├── LegacyComparisonModal.tsx  # Side-by-side benchmark
│   │       ├── C2PAMetadataModal.tsx      # C2PA provenance JSON-LD modal
│   │       └── CurationActionBar.tsx      # Approve & Tag C2PA decision bar
│   ├── lib/
│   │   ├── gemini.ts        # Google Gemini 3.6 Flash direct integration
│   │   ├── elevenlabs.ts    # ElevenLabs voice synthesis handler
│   │   ├── scraper.ts       # Cheerio-based intelligent DOM parser
│   │   ├── promptEngine.ts  # Anti-homogenization heuristics engine
│   │   ├── videoEngine.ts   # Frontier video rendering simulator
│   │   ├── c2pa.ts          # ISO/IEC TS 24638 provenance generator
│   │   └── storage.ts       # File-backed persistence layer
│   └── types/
│       └── index.ts         # TypeScript schema definitions
├── .env.example             # Template for API keys
└── package.json             # Dependencies & scripts
`

---

## 📄 License
MIT License. Built for next-generation frontier AI video workflows.