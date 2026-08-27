"use client";

import React from "react";
import { VideoGeneration } from "@/types";
import { 
  ShieldCheck, 
  Sparkles, 
  Flame, 
  Activity, 
  Sliders, 
  Cpu, 
  Eye, 
  Volume2, 
  Palette,
  CheckCircle2,
  AlertTriangle,
  Zap
} from "lucide-react";

interface MicroExpressionRadarProps {
  generation: VideoGeneration;
  onOpenPromptStudio: () => void;
}

export function MicroExpressionRadar({
  generation,
  onOpenPromptStudio
}: MicroExpressionRadarProps) {
  const { metrics, scenePrompt, productInfo } = generation;

  return (
    <div className="space-y-4 text-xs">
      
      {/* Challenge 1 & 4 Solution Summary Banner */}
      <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-950/60 via-slate-900 to-emerald-950/40 border border-indigo-500/30 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Frontier Frame-by-Frame Generation
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 font-semibold">
            Bypassing Templates
          </span>
        </div>
        <h3 className="text-sm font-bold text-white">
          {scenePrompt.narrativeAngle}
        </h3>
        <p className="text-slate-300 leading-relaxed text-[11px]">
          Synthesized from raw URL value propositions with zero reliance on predefined UGC templates or static avatar wireframes.
        </p>
      </div>

      {/* Core Authenticity Metrics Grid (Challenge 1 Solvers) */}
      <div className="grid grid-cols-2 gap-2.5">
        
        {/* Uncanny Valley Risk */}
        <div className="p-3 rounded-xl bg-cyber-800/60 border border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[11px]">
            <span className="flex items-center gap-1">
              <Eye className="w-3 h-3 text-emerald-400" />
              Uncanny Valley Risk
            </span>
            <span className="text-emerald-400 font-bold font-mono">{metrics.uncannyValleyRisk}%</span>
          </div>
          <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-emerald-500 h-full rounded-full transition-all" 
              style={{ width: `${Math.min(100, metrics.uncannyValleyRisk * 8)}%` }} 
            />
          </div>
          <span className="text-[10px] text-emerald-400 font-medium">Optimal: Ultra-Low Risk</span>
        </div>

        {/* Micro-Expression Naturalness */}
        <div className="p-3 rounded-xl bg-cyber-800/60 border border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[11px]">
            <span className="flex items-center gap-1">
              <Activity className="w-3 h-3 text-indigo-400" />
              Micro-Expression Score
            </span>
            <span className="text-indigo-300 font-bold font-mono">{metrics.microExpressionScore}%</span>
          </div>
          <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-indigo-500 h-full rounded-full transition-all" 
              style={{ width: `${metrics.microExpressionScore}%` }} 
            />
          </div>
          <span className="text-[10px] text-indigo-300 font-medium">Natural Asymmetry & Eye Saccades</span>
        </div>

        {/* Anti-Homogenization Entropy */}
        <div className="p-3 rounded-xl bg-cyber-800/60 border border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[11px]">
            <span className="flex items-center gap-1">
              <Zap className="w-3 h-3 text-amber-400" />
              Anti-Homogenization
            </span>
            <span className="text-amber-300 font-bold font-mono">{metrics.homogenizationIndex}%</span>
          </div>
          <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-amber-500 h-full rounded-full transition-all" 
              style={{ width: `${metrics.homogenizationIndex}%` }} 
            />
          </div>
          <span className="text-[10px] text-amber-300 font-medium">100% Bespoke Scene Geometry</span>
        </div>

        {/* Voice Accent & Cadence */}
        <div className="p-3 rounded-xl bg-cyber-800/60 border border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[11px]">
            <span className="flex items-center gap-1">
              <Volume2 className="w-3 h-3 text-cyan-400" />
              Voice Naturalness
            </span>
            <span className="text-cyan-300 font-bold font-mono">{metrics.lipSyncAccuracy}%</span>
          </div>
          <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-cyan-500 h-full rounded-full transition-all" 
              style={{ width: `${metrics.lipSyncAccuracy}%` }} 
            />
          </div>
          <span className="text-[10px] text-cyan-300 font-medium">ElevenLabs Breath & Filler Anchors</span>
        </div>

      </div>

      {/* Voice Demographics & Regional Accent Nuance */}
      <div className="p-3.5 rounded-xl bg-cyber-800/40 border border-slate-800 space-y-2">
        <div className="flex items-center justify-between text-slate-300 font-semibold text-xs">
          <span className="flex items-center gap-1.5">
            <Volume2 className="w-4 h-4 text-emerald-400" />
            Regional Voice Profile (ElevenLabs v2.5)
          </span>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            Stability: {scenePrompt.voiceProfile.stability} (Wobble Enabled)
          </span>
        </div>

        <div className="text-slate-300 text-[11px] space-y-1">
          <div className="flex justify-between">
            <span className="text-slate-400">Actor Profile:</span>
            <span className="text-white font-medium">{scenePrompt.voiceProfile.voiceName} ({scenePrompt.voiceProfile.ageRange})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Regional Nuance:</span>
            <span className="text-indigo-300 font-medium">{scenePrompt.voiceProfile.accent}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Cadence Pattern:</span>
            <span className="text-slate-200">{scenePrompt.voiceProfile.conversationalCadence}</span>
          </div>
        </div>
      </div>

      {/* Dynamic Camera Kinematics & Physics */}
      <div className="p-3.5 rounded-xl bg-cyber-800/40 border border-slate-800 space-y-2">
        <div className="flex items-center justify-between text-slate-300 font-semibold text-xs">
          <span className="flex items-center gap-1.5">
            <Palette className="w-4 h-4 text-indigo-400" />
            Cinematography & Lighting Physics
          </span>
          <button
            onClick={onOpenPromptStudio}
            className="text-[10px] text-indigo-400 hover:text-indigo-300 flex items-center gap-0.5 underline"
          >
            Inspect Prompts
          </button>
        </div>

        <div className="text-slate-300 text-[11px] space-y-1.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/80 font-mono">
          <p className="text-slate-300 leading-relaxed">
            <strong className="text-indigo-400">Camera:</strong> {scenePrompt.shotList[0]?.cameraMovement}
          </p>
          <p className="text-slate-300 leading-relaxed">
            <strong className="text-emerald-400">Lighting:</strong> {productInfo.visualAesthetic.lightingMotif}
          </p>
        </div>
      </div>

      {/* Anti-Template Heuristics Enforced */}
      <div className="p-3.5 rounded-xl bg-cyber-800/40 border border-slate-800 space-y-2">
        <div className="flex items-center justify-between text-slate-300 font-semibold text-xs">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            Anti-Template Rules Active ({scenePrompt.antiTemplateRulesApplied.length})
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {scenePrompt.antiTemplateRulesApplied.map((rule, idx) => (
            <span
              key={idx}
              className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-700/60 font-mono"
            >
              ✓ {rule}
            </span>
          ))}
        </div>
      </div>

    </div>
  );
}
