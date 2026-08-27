"use client";

import React, { useState } from "react";
import { 
  X, 
  SlidersHorizontal, 
  Sparkles, 
  Camera, 
  Eye, 
  Volume2, 
  Copy, 
  Check, 
  Layers, 
  Cpu,
  Zap,
  Film
} from "lucide-react";
import { ScenePrompt, IngestedProduct } from "@/types";

interface PromptStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  prompt: ScenePrompt;
  product: IngestedProduct;
  onRegenerateNewPrompts?: (count: number) => void;
}

export function PromptStudioModal({
  isOpen,
  onClose,
  prompt,
  product,
  onRegenerateNewPrompts
}: PromptStudioModalProps) {
  const [activeTab, setActiveTab] = useState<"shots" | "veo" | "sora" | "voice">("shots");
  const [copiedPrompt, setCopiedPrompt] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPrompt(label);
    setTimeout(() => setCopiedPrompt(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-cyber-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-cyber-800/60">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
              <SlidersHorizontal className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                Dynamic Prompt Architecture Studio
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  Entropy: {prompt.entropyScore}%
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Non-templated shot-by-shot kinematics & micro-expression director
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

        {/* Tab Navigation */}
        <div className="px-6 border-b border-slate-800 flex gap-4 text-xs font-semibold bg-cyber-950">
          {[
            { id: "shots", label: "Cinematic Shot List (3 Cuts)", icon: Film },
            { id: "veo", label: "Raw Veo 3 Video Prompt", icon: Cpu },
            { id: "sora", label: "Raw Sora 2 Pro Prompt", icon: Sparkles },
            { id: "voice", label: "ElevenLabs Voice Director", icon: Volume2 }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3 flex items-center gap-1.5 border-b-2 transition-all ${
                  activeTab === tab.id
                    ? "border-indigo-500 text-indigo-400"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Tab 1: Shot List */}
          {activeTab === "shots" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Shot-by-Shot Kinematics & Facial Directing
                </span>
                <span className="text-xs text-emerald-400 font-mono">
                  Zero Template Remixing
                </span>
              </div>

              <div className="space-y-3">
                {prompt.shotList.map((shot) => (
                  <div key={shot.shotNumber} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-indigo-300">
                        Shot #{shot.shotNumber} ({shot.durationSec}s)
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                        {shot.microExpressions.length} Micro-Expressions Injected
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="space-y-1">
                        <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                          <Camera className="w-3 h-3 text-emerald-400" />
                          Camera Movement & Physics:
                        </span>
                        <p className="text-slate-200 font-mono text-[11px] bg-slate-950 p-2 rounded border border-slate-800">
                          {shot.cameraMovement}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                          <Eye className="w-3 h-3 text-indigo-400" />
                          Actor Direction & Micro-Dynamics:
                        </span>
                        <p className="text-slate-200 font-mono text-[11px] bg-slate-950 p-2 rounded border border-slate-800">
                          {shot.actorDirection}
                        </p>
                      </div>
                    </div>

                    {shot.dialogueLine && (
                      <div className="pt-1">
                        <span className="text-[11px] font-semibold text-slate-400">Dialogue & Breath Anchors:</span>
                        <p className="text-emerald-300 font-mono text-[11px] bg-slate-950 p-2 rounded border border-slate-800 mt-1">
                          {shot.dialogueLine}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 2: Raw Veo Prompt */}
          {activeTab === "veo" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300">Frontier Veo 3 Video Prompt</span>
                <button
                  onClick={() => handleCopy(prompt.rawVeoPrompt, "veo")}
                  className="flex items-center gap-1 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors"
                >
                  {copiedPrompt === "veo" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedPrompt === "veo" ? "Copied!" : "Copy Prompt"}</span>
                </button>
              </div>

              <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-indigo-300 leading-relaxed whitespace-pre-wrap">
                {prompt.rawVeoPrompt}
              </pre>
            </div>
          )}

          {/* Tab 3: Raw Sora Prompt */}
          {activeTab === "sora" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300">Frontier Sora 2 Pro Prompt</span>
                <button
                  onClick={() => handleCopy(prompt.rawSoraPrompt, "sora")}
                  className="flex items-center gap-1 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors"
                >
                  {copiedPrompt === "sora" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedPrompt === "sora" ? "Copied!" : "Copy Prompt"}</span>
                </button>
              </div>

              <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300 leading-relaxed whitespace-pre-wrap">
                {prompt.rawSoraPrompt}
              </pre>
            </div>
          )}

          {/* Tab 4: Voice Profile */}
          {activeTab === "voice" && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Volume2 className="w-4 h-4 text-cyan-400" />
                  ElevenLabs Regional Voice Tuning
                </h3>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-slate-400 block mb-1">Voice Accent & Dialect:</span>
                    <strong className="text-white">{prompt.voiceProfile.accent}</strong>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-slate-400 block mb-1">Stability Coefficient:</span>
                    <strong className="text-emerald-400 font-mono">{prompt.voiceProfile.stability} (Natural Vocal Tremor)</strong>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-slate-400 block mb-1">Conversational Cadence:</span>
                    <strong className="text-cyan-300">{prompt.voiceProfile.conversationalCadence}</strong>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-slate-400 block mb-1">Breath Inhale Anchors:</span>
                    <strong className="text-emerald-400 font-mono">Enabled (`[breath]`, `[pause]`)</strong>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-cyber-800/60 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>Anti-Gravity Anti-Homogenization Engine</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
