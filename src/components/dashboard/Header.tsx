"use client";

import React from "react";
import { 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  Globe, 
  Activity, 
  Film, 
  SlidersHorizontal,
  Flame
} from "lucide-react";

interface HeaderProps {
  onOpenIngest: () => void;
  onOpenPromptStudio: () => void;
  onOpenComparison: () => void;
  totalGenerations: number;
  approvedCount: number;
}

export function Header({
  onOpenIngest,
  onOpenPromptStudio,
  onOpenComparison,
  totalGenerations,
  approvedCount,
}: HeaderProps) {
  return (
    <header className="border-b border-slate-800/80 bg-cyber-900/90 backdrop-blur-md sticky top-0 z-30 px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
      {/* Brand & Engine Identifier */}
      <div className="flex items-center gap-4">
        <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-emerald-400 p-[1px] shadow-lg shadow-indigo-500/20">
          <div className="w-full h-full bg-cyber-900 rounded-xl flex items-center justify-center">
            <Film className="w-5 h-5 text-emerald-400" />
          </div>
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
        </div>

        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              FASTLANE <span className="text-gradient font-black text-xs uppercase px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/30">Next-Gen Content Studio</span>
            </h1>
          </div>
          <p className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
            <span className="text-emerald-400 font-medium">Frontier From-Scratch Engine</span>
            <span>•</span>
            <span className="text-slate-400">Zero Template-Remixing</span>
            <span>•</span>
            <span className="text-indigo-400">Micro-Expression Authenticity</span>
          </p>
        </div>
      </div>

      {/* Live System Status Badges */}
      <div className="hidden lg:flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/60 border border-slate-700/60 text-xs">
          <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="text-slate-300">Entropy Engine:</span>
          <span className="text-emerald-400 font-semibold">97.8% (Anti-Homogenized)</span>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/60 border border-slate-700/60 text-xs">
          <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
          <span className="text-slate-300">C2PA Provenance:</span>
          <span className="text-indigo-400 font-semibold">v2.1 Active</span>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/60 border border-slate-700/60 text-xs">
          <Layers className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-slate-300">Models:</span>
          <span className="text-amber-400 font-medium">Veo 3 • Sora 2 Pro • ElevenLabs</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2.5">
        <button
          onClick={onOpenComparison}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition-all hover:border-indigo-500/50 shadow-sm"
          title="Compare Frontier From-Scratch vs Legacy Avatar Template"
        >
          <Flame className="w-3.5 h-3.5 text-amber-400" />
          <span className="hidden sm:inline">Compare vs.</span> Template-Remix
        </button>

        <button
          onClick={onOpenPromptStudio}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition-all hover:border-indigo-500/50 shadow-sm"
          title="Inspect Dynamic Scene Prompts and Micro-Expression Cues"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-400" />
          <span>Prompt Studio</span>
        </button>

        <button
          onClick={onOpenIngest}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600 via-indigo-500 to-emerald-500 hover:from-indigo-500 hover:to-emerald-400 text-xs font-bold text-white shadow-lg shadow-indigo-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
        >
          <Globe className="w-4 h-4 text-emerald-200" />
          <span>+ Ingest Product URL</span>
        </button>
      </div>
    </header>
  );
}
