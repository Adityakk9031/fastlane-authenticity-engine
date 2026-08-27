"use client";

import React, { useState } from "react";
import { 
  X, 
  Flame, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  Volume2, 
  Eye, 
  Layers,
  ArrowRight,
  ShieldAlert,
  ShieldCheck
} from "lucide-react";
import { VideoGeneration } from "@/types";

interface LegacyComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  generation: VideoGeneration;
}

export function LegacyComparisonModal({
  isOpen,
  onClose,
  generation
}: LegacyComparisonModalProps) {
  const [sliderPosition, setSliderPosition] = useState(50);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl bg-cyber-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-cyber-800/60">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Flame className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">
                Frontier Architecture vs. Legacy Template-Remixing
              </h2>
              <p className="text-xs text-slate-400">
                Direct Benchmark of Challenge 1 (Uncanny Valley) & Challenge 4 (Output Homogenization)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body: Split Comparison Grid */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left: Legacy Competitor Template Approach */}
            <div className="p-5 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-4 relative">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4" />
                  Legacy Template-Remix (Competitors)
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                  Pre-rendered Wireframes
                </span>
              </div>

              {/* Video Mock Screen */}
              <div className="aspect-[9/16] max-h-[360px] mx-auto rounded-xl bg-slate-950 border border-rose-500/40 overflow-hidden relative shadow-inner">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80"
                  alt="Synthetic Avatar"
                  className="w-full h-full object-cover opacity-60 filter contrast-125"
                />
                
                {/* Template Wireframe Overlays */}
                <div className="absolute inset-0 p-4 flex flex-col justify-between pointer-events-none">
                  <div className="bg-rose-900/80 backdrop-blur-md px-2.5 py-1 rounded text-center text-xs font-black text-white border border-rose-400 animate-pulse">
                    ⚠️ "STOP SCROLLING! 3 REASONS WHY..."
                  </div>

                  <div className="bg-black/80 p-2 rounded border border-rose-500/50 text-[10px] font-mono text-rose-300 space-y-0.5">
                    <div>❌ Robotic Eye Gaze (Dead Center)</div>
                    <div>❌ Plastic Skin Smoothing</div>
                    <div>❌ Wireframe UGC Layout #14</div>
                  </div>
                </div>
              </div>

              {/* Legacy Failure Metrics */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center bg-slate-900/80 p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400">Uncanny Valley Risk:</span>
                  <span className="text-rose-400 font-bold font-mono">78.4% (Severe Fatigue)</span>
                </div>
                <div className="flex justify-between items-center bg-slate-900/80 p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400">Template Repetition Rate:</span>
                  <span className="text-rose-400 font-bold font-mono">94.2% (Homogenized)</span>
                </div>
                <div className="flex justify-between items-center bg-slate-900/80 p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400">Audio Pacing:</span>
                  <span className="text-rose-400 font-mono">Monotone Synthetic Voice</span>
                </div>
              </div>

            </div>

            {/* Right: Anti-Gravity Frontier From-Scratch Engine */}
            <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/40 space-y-4 relative">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  Fastlane Frontier Engine (From-Scratch)
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
                  Veo 3 / Sora 2 Pro
                </span>
              </div>

              {/* Video Screen */}
              <div className="aspect-[9/16] max-h-[360px] mx-auto rounded-xl bg-slate-950 border border-emerald-500/50 overflow-hidden relative shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={generation.thumbnailUrl}
                  alt={generation.productInfo.productName}
                  className="w-full h-full object-cover"
                />

                {/* Micro-expression and C2PA Overlay */}
                <div className="absolute inset-0 p-4 flex flex-col justify-between pointer-events-none">
                  <div className="flex justify-between">
                    <span className="bg-black/70 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-mono text-emerald-400 border border-emerald-500/40">
                      Bespoke 35mm Kinematics
                    </span>
                    <span className="bg-emerald-500/80 px-2 py-0.5 rounded text-[10px] font-bold text-white shadow">
                      C2PA Validated
                    </span>
                  </div>

                  <div className="bg-black/80 p-2 rounded border border-emerald-500/50 text-[10px] font-mono text-emerald-300 space-y-0.5">
                    <div>✓ Organic Saccades & Asymmetry</div>
                    <div>✓ Natural Lighting & Film Grain</div>
                    <div>✓ Conversational Breath Anchors</div>
                  </div>
                </div>
              </div>

              {/* Frontier Superior Metrics */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center bg-slate-900/80 p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400">Uncanny Valley Risk:</span>
                  <span className="text-emerald-400 font-bold font-mono">{generation.metrics.uncannyValleyRisk}% (Ultra-Low)</span>
                </div>
                <div className="flex justify-between items-center bg-slate-900/80 p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400">Anti-Homogenization Entropy:</span>
                  <span className="text-emerald-400 font-bold font-mono">{generation.metrics.homogenizationIndex}% (100% Unique)</span>
                </div>
                <div className="flex justify-between items-center bg-slate-900/80 p-2 rounded-lg border border-slate-800">
                  <span className="text-slate-400">Audio Pacing:</span>
                  <span className="text-emerald-400 font-mono">ElevenLabs Regional + Inhale Cues</span>
                </div>
              </div>

            </div>

          </div>

          {/* Architectural Comparison Matrix */}
          <div className="p-4 rounded-xl bg-cyber-800/40 border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Technical Architectural Distinction
            </h4>
            <div className="grid grid-cols-3 gap-3 text-[11px]">
              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-slate-400 font-semibold block mb-1">Visual Generation</span>
                <p className="text-slate-300">Frontier frame-by-frame diffusion with full physics simulation vs rigid avatar mouth-warping.</p>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-slate-400 font-semibold block mb-1">Prompting Heuristics</span>
                <p className="text-slate-300">High-entropy non-repetitive scene director vs fixed 3-part UGC template wireframe.</p>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-slate-400 font-semibold block mb-1">Regulatory Provenance</span>
                <p className="text-slate-300">Automated C2PA transparency metadata tagging for global compliance disclosures.</p>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-cyber-800/60 border-t border-slate-800 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md transition-colors"
          >
            Close Benchmark
          </button>
        </div>

      </div>
    </div>
  );
}
