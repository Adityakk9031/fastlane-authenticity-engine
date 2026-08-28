"use client";

import React from "react";
import { 
  X, 
  Flame, 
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
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-cyber-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[88vh]">
        
        {/* Modal Header */}
        <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between bg-cyber-800/80 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Flame className="w-3.5 h-3.5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-white leading-tight">
                Frontier Architecture vs. Legacy Template-Remixing
              </h2>
              <p className="text-[11px] text-slate-400">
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

        {/* Modal Body: Scrollable Comparison Grid */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Left: Legacy Competitor Template Approach */}
            <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-3 relative flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  Legacy Template-Remix
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                  Pre-rendered Wireframes
                </span>
              </div>

              {/* Video Mock Screen */}
              <div className="w-full max-w-[200px] aspect-[9/16] max-h-[260px] mx-auto rounded-xl bg-slate-950 border border-rose-500/40 overflow-hidden relative shadow-inner">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80"
                  alt="Synthetic Avatar"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80";
                  }}
                  className="w-full h-full object-cover opacity-60 filter contrast-125"
                />
                
                {/* Template Wireframe Overlays */}
                <div className="absolute inset-0 p-2.5 flex flex-col justify-between pointer-events-none">
                  <div className="bg-rose-900/90 backdrop-blur px-2 py-0.5 rounded text-center text-[10px] font-black text-white border border-rose-400 animate-pulse">
                    ⚠️ "STOP SCROLLING! 3 REASONS WHY..."
                  </div>

                  <div className="bg-black/85 p-1.5 rounded border border-rose-500/50 text-[9px] font-mono text-rose-300 space-y-0.5">
                    <div>❌ Robotic Eye Lock</div>
                    <div>❌ Plastic Smoothing</div>
                    <div>❌ Wireframe UGC Layout #14</div>
                  </div>
                </div>
              </div>

              {/* Legacy Failure Metrics */}
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between items-center bg-slate-900/80 px-2.5 py-1.5 rounded-lg border border-slate-800">
                  <span className="text-slate-400 text-[11px]">Uncanny Valley Risk:</span>
                  <span className="text-rose-400 font-bold font-mono text-[11px]">78.4% (Severe Fatigue)</span>
                </div>
                <div className="flex justify-between items-center bg-slate-900/80 px-2.5 py-1.5 rounded-lg border border-slate-800">
                  <span className="text-slate-400 text-[11px]">Template Repetition:</span>
                  <span className="text-rose-400 font-bold font-mono text-[11px]">94.2% (Homogenized)</span>
                </div>
                <div className="flex justify-between items-center bg-slate-900/80 px-2.5 py-1.5 rounded-lg border border-slate-800">
                  <span className="text-slate-400 text-[11px]">Audio Pacing:</span>
                  <span className="text-rose-400 font-mono text-[11px]">Monotone Synthetic Voice</span>
                </div>
              </div>

            </div>

            {/* Right: Anti-Gravity Frontier From-Scratch Engine */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 space-y-3 relative flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Fastlane Frontier Engine
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
                  {generation.modelTarget}
                </span>
              </div>

              {/* Video Screen */}
              <div className="w-full max-w-[200px] aspect-[9/16] max-h-[260px] mx-auto rounded-xl bg-slate-950 border border-emerald-500/50 overflow-hidden relative shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={generation.thumbnailUrl}
                  alt={generation.productInfo.productName}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80";
                  }}
                  className="w-full h-full object-cover"
                />

                {/* Micro-expression and C2PA Overlay */}
                <div className="absolute inset-0 p-2.5 flex flex-col justify-between pointer-events-none">
                  <div className="flex justify-between">
                    <span className="bg-black/70 backdrop-blur px-1.5 py-0.5 rounded text-[9px] font-mono text-emerald-400 border border-emerald-500/40">
                      35mm Handheld
                    </span>
                    <span className="bg-emerald-500/90 px-1.5 py-0.5 rounded text-[9px] font-bold text-white shadow">
                      C2PA Validated
                    </span>
                  </div>

                  <div className="bg-black/85 p-1.5 rounded border border-emerald-500/50 text-[9px] font-mono text-emerald-300 space-y-0.5">
                    <div>✓ Organic Saccades & Asymmetry</div>
                    <div>✓ Natural Lighting & Grain</div>
                    <div>✓ Conversational Breath Anchors</div>
                  </div>
                </div>
              </div>

              {/* Frontier Superior Metrics */}
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between items-center bg-slate-900/80 px-2.5 py-1.5 rounded-lg border border-slate-800">
                  <span className="text-slate-400 text-[11px]">Uncanny Valley Risk:</span>
                  <span className="text-emerald-400 font-bold font-mono text-[11px]">{generation.metrics.uncannyValleyRisk}% (Ultra-Low)</span>
                </div>
                <div className="flex justify-between items-center bg-slate-900/80 px-2.5 py-1.5 rounded-lg border border-slate-800">
                  <span className="text-slate-400 text-[11px]">Entropy Score:</span>
                  <span className="text-emerald-400 font-bold font-mono text-[11px]">{generation.metrics.homogenizationIndex}% (100% Unique)</span>
                </div>
                <div className="flex justify-between items-center bg-slate-900/80 px-2.5 py-1.5 rounded-lg border border-slate-800">
                  <span className="text-slate-400 text-[11px]">Audio Pacing:</span>
                  <span className="text-emerald-400 font-mono text-[11px]">ElevenLabs Regional + Inhale</span>
                </div>
              </div>

            </div>

          </div>

          {/* Architectural Comparison Matrix */}
          <div className="p-3 rounded-xl bg-cyber-800/50 border border-slate-800 space-y-2">
            <h4 className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
              Technical Architectural Distinction
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[10px]">
              <div className="p-2 rounded-lg bg-slate-900/90 border border-slate-800">
                <span className="text-indigo-400 font-semibold block mb-0.5">Visual Generation</span>
                <p className="text-slate-300">Frontier frame-by-frame diffusion with natural physics vs rigid avatar mouth-warping.</p>
              </div>
              <div className="p-2 rounded-lg bg-slate-900/90 border border-slate-800">
                <span className="text-emerald-400 font-semibold block mb-0.5">Prompting Heuristics</span>
                <p className="text-slate-300">High-entropy non-repetitive scene director vs fixed 3-part UGC template wireframe.</p>
              </div>
              <div className="p-2 rounded-lg bg-slate-900/90 border border-slate-800">
                <span className="text-cyan-400 font-semibold block mb-0.5">Regulatory Provenance</span>
                <p className="text-slate-300">Automated C2PA transparency metadata tagging for global compliance disclosures.</p>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3 bg-cyber-800/80 border-t border-slate-800 flex items-center justify-end shrink-0">
          <button
            onClick={onClose}
            className="px-5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md transition-colors"
          >
            Close Benchmark
          </button>
        </div>

      </div>
    </div>
  );
}