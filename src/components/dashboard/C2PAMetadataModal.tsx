"use client";

import React, { useState } from "react";
import { 
  X, 
  ShieldCheck, 
  FileCode, 
  Copy, 
  Check, 
  Download, 
  Lock, 
  Cpu, 
  Sparkles,
  ExternalLink
} from "lucide-react";
import { VideoGeneration } from "@/types";

interface C2PAMetadataModalProps {
  isOpen: boolean;
  onClose: () => void;
  generation: VideoGeneration;
}

export function C2PAMetadataModal({
  isOpen,
  onClose,
  generation
}: C2PAMetadataModalProps) {
  const [copied, setCopied] = useState(false);
  const { c2paMetadata, modelTarget, scenePrompt, productInfo } = generation;

  if (!isOpen) return null;

  const manifestJsonString = JSON.stringify({
    "@context": "https://c2pa.org/standards/manifest/v2.1",
    claim_generator: c2paMetadata.claimGenerator,
    title: `${productInfo.productName} - ${scenePrompt.narrativeAngle}`,
    format: "video/mp4",
    instance_id: generation.id,
    signature: {
      type: "sha256-ecdsa",
      watermark_hash: c2paMetadata.watermarkHash,
      compliance_standard: c2paMetadata.complianceStandard,
      timestamp: c2paMetadata.creationTimestamp
    },
    ai_transparency: {
      label: c2paMetadata.aiTransparencyLabel,
      visual_generator: modelTarget,
      audio_generator: c2paMetadata.generatorModels.audio,
      prompt_engine: c2paMetadata.generatorModels.script,
      anti_homogenization_entropy: `${scenePrompt.entropyScore}%`
    },
    assertions: c2paMetadata.provenanceAssertions
  }, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(manifestJsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([manifestJsonString], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `c2pa-manifest-${generation.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-cyber-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-cyber-800/60">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">
                C2PA Content Provenance & Transparency Manifest
              </h2>
              <p className="text-xs text-slate-400">
                Coalition for Content Provenance and Authenticity (C2PA v2.1 Standards)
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

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          
          {/* Transparency Compliance Overview */}
          <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5" />
                Cryptographically Signed Transparency Assertion
              </span>
              <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/20">
                Article 52(3) Compliant
              </span>
            </div>
            
            <p className="text-xs text-slate-300">
              This short-form content asset has been automatically embedded with machine-readable metadata disclosing synthetic visual rendering and AI neural voice cloning to comply with emerging digital distribution transparency laws.
            </p>

            <div className="grid grid-cols-2 gap-2 text-xs pt-1">
              <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800">
                <span className="text-slate-400 text-[11px] block">Public Disclosure Label:</span>
                <strong className="text-white text-[11px]">{c2paMetadata.aiTransparencyLabel}</strong>
              </div>
              <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800">
                <span className="text-slate-400 text-[11px] block">Cryptographic Watermark:</span>
                <strong className="text-emerald-400 font-mono text-[10px] truncate block">{c2paMetadata.watermarkHash}</strong>
              </div>
            </div>
          </div>

          {/* Machine-Readable JSON-LD Manifest Viewer */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <FileCode className="w-4 h-4 text-indigo-400" />
                C2PA Provenance Manifest (JSON-LD)
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition-colors"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>

                <button
                  onClick={handleDownload}
                  className="flex items-center gap-1 px-2.5 py-1 rounded bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow transition-colors"
                >
                  <Download className="w-3 h-3" />
                  <span>Download .json</span>
                </button>
              </div>
            </div>

            <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-emerald-400/90 overflow-x-auto max-h-60 leading-relaxed">
              {manifestJsonString}
            </pre>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-cyber-800/60 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            ISO/IEC TS 24638 Content Authenticity Standard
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
