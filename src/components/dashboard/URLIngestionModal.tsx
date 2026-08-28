"use client";

import React, { useState } from "react";
import { 
  X, 
  Globe, 
  Sparkles, 
  CheckCircle2, 
  Loader2, 
  ArrowRight, 
  Cpu, 
  ShieldCheck,
  Zap
} from "lucide-react";
import { IngestedProduct } from "@/types";

interface URLIngestionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onIngestSuccess: (data: { product: IngestedProduct }) => void;
}

const PRESET_URLS = [
  { name: "Athletic Greens (AG1)", url: "https://drinkag1.com", tone: "Clinical Tech / High-Performance", desc: "All-in-one daily nutrition & gut health" },
  { name: "Liquid Death", url: "https://liquiddeath.com", tone: "Gritty Authenticity / Rebellious", desc: "Alps mountain water in tallboy aluminum" },
  { name: "Eight Sleep Pod 4", url: "https://eightsleep.com", tone: "Understated Premium / Luxury", desc: "AI smart mattress autopilot cooling" },
  { name: "Notion AI", url: "https://notion.so/product/ai", tone: "Warm Conversational / Productive", desc: "Integrated connected workspace AI" },
  { name: "Linear App", url: "https://linear.app", tone: "High-Performance Precision", desc: "Purpose-built engineering issue tracker" }
];

export function URLIngestionModal({ isOpen, onClose, onIngestSuccess }: URLIngestionModalProps) {
  const [urlInput, setUrlInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [extractedPreview, setExtractedPreview] = useState<IngestedProduct | null>(null);
  const [resultData, setResultData] = useState<{ product: IngestedProduct } | null>(null);

  if (!isOpen) return null;

  const handleIngest = async (targetUrl: string) => {
    if (!targetUrl.trim()) return;
    setIsLoading(true);
    setActiveStep(1);
    setExtractedPreview(null);
    setResultData(null);

    const stepTimer1 = setTimeout(() => setActiveStep(2), 1500);
    const stepTimer2 = setTimeout(() => setActiveStep(3), 3000);

    try {
      const res = await fetch("/api/ingest-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: targetUrl.trim() })
      });

      clearTimeout(stepTimer1);
      clearTimeout(stepTimer2);

      if (!res.ok) {
        throw new Error(`Ingestion failed with status ${res.status}`);
      }

      setActiveStep(4);
      const data = await res.json();
      setExtractedPreview(data.product);
      setResultData(data);
      setIsLoading(false);

    } catch (err) {
      console.error("Ingestion failed:", err);
      setIsLoading(false);
      setActiveStep(0);
      alert("Ingestion error: Could not reach the server or API key. Check console for details.");
    }
  };

  const handleFinish = () => {
    if (resultData) {
      onIngestSuccess(resultData);
    } else {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-cyber-900 border border-slate-700/80 rounded-2xl shadow-2xl shadow-indigo-500/10 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-cyber-800/60">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Ingest Product Website</h2>
              <p className="text-xs text-slate-400">Powered by Gemini 3.6 Flash & ElevenLabs</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            disabled={isLoading}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 overflow-y-auto">
          
          {/* Input & Form */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Target Landing Page URL
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="url"
                  placeholder="https://yourproduct.com"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  disabled={isLoading}
                  onKeyDown={(e) => e.key === "Enter" && handleIngest(urlInput)}
                  className="w-full bg-slate-950/80 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-mono"
                />
              </div>
              <button
                onClick={() => handleIngest(urlInput)}
                disabled={isLoading || !urlInput.trim()}
                className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 disabled:opacity-50 text-white font-bold text-sm rounded-xl flex items-center gap-2 shadow-lg transition-all"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-emerald-200" />
                    <span>Ingest & Direct</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Quick Presets */}
          {!isLoading && !extractedPreview && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Or Select a Verified Benchmark Preset
                </span>
                <span className="text-[11px] text-emerald-400 font-mono">Gemini 3.6 Flash Active</span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PRESET_URLS.map((preset) => (
                  <button
                    key={preset.url}
                    onClick={() => {
                      setUrlInput(preset.url);
                      handleIngest(preset.url);
                    }}
                    disabled={isLoading}
                    className="text-left p-3 rounded-xl bg-slate-800/40 hover:bg-slate-800/90 border border-slate-700/60 hover:border-indigo-500/50 transition-all group"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">
                        {preset.name}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-indigo-400 transform group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-1">{preset.desc}</p>
                    <span className="inline-block mt-1.5 text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                      {preset.tone}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Real-Time Extraction Stepper */}
          {isLoading && (
            <div className="p-4 rounded-xl bg-cyber-800/90 border border-indigo-500/30 space-y-3 animate-in fade-in duration-300">
              <div className="flex items-center justify-between text-xs font-bold text-slate-200">
                <span className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-emerald-400 animate-spin" />
                  Live Frontier Ingestion Pipeline
                </span>
                <span className="text-indigo-400 font-mono">Step {activeStep} of 4</span>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className={`flex items-center gap-2 ${activeStep >= 1 ? "text-emerald-400" : "text-slate-500"}`}>
                  {activeStep > 1 ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>1. Scraping DOM & extracting core value propositions</span>
                </div>
                <div className={`flex items-center gap-2 ${activeStep >= 2 ? "text-emerald-400" : "text-slate-500"}`}>
                  {activeStep > 2 ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : activeStep === 2 ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <div className="w-3.5 h-3.5" />}
                  <span>2. Synthesizing brand tone & lighting motifs</span>
                </div>
                <div className={`flex items-center gap-2 ${activeStep >= 3 ? "text-emerald-400" : "text-slate-500"}`}>
                  {activeStep > 3 ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : activeStep === 3 ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <div className="w-3.5 h-3.5" />}
                  <span>3. <strong>Gemini 3.6 Flash</strong> directing 35mm kinematics & facial micro-expressions</span>
                </div>
                <div className={`flex items-center gap-2 ${activeStep >= 4 ? "text-emerald-400" : "text-slate-500"}`}>
                  {activeStep === 4 ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <div className="w-3.5 h-3.5" />}
                  <span>4. ElevenLabs voice tuning & C2PA compliance signed</span>
                </div>
              </div>
            </div>
          )}

          {/* Extracted Product Preview Card */}
          {extractedPreview && (
            <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/40 space-y-3 animate-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Successfully Directed by Gemini 3.6 Flash
                </span>
                <span className="text-[11px] font-mono text-slate-400">{extractedPreview.brandTone}</span>
              </div>
              <h3 className="text-sm font-bold text-white">{extractedPreview.productName}</h3>
              <p className="text-xs text-slate-300">{extractedPreview.headline}</p>

              <div className="space-y-1 pt-1">
                <span className="text-[11px] font-semibold text-slate-400">Core Value Propositions Extracted:</span>
                <div className="flex flex-wrap gap-1.5">
                  {extractedPreview.valueProps.slice(0, 3).map((prop, idx) => (
                    <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      {prop}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleFinish}
                  className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold rounded-xl shadow flex items-center gap-1.5 transition-all"
                >
                  <span>View Renders in Studio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-cyber-800/60 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            C2PA Content Provenance Ready
          </span>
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