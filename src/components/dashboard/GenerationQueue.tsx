"use client";

import React, { useState } from "react";
import { 
  VideoGeneration, 
  CurationStatus 
} from "@/types";
import { 
  CheckCircle2, 
  Clock, 
  XCircle, 
  Sparkles, 
  Search, 
  Filter, 
  Cpu,
  ShieldCheck,
  Flame,
  Volume2
} from "lucide-react";

interface GenerationQueueProps {
  generations: VideoGeneration[];
  activeGenerationId: string | null;
  onSelectGeneration: (id: string) => void;
}

export function GenerationQueue({
  generations,
  activeGenerationId,
  onSelectGeneration,
}: GenerationQueueProps) {
  const [filterStatus, setFilterStatus] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filtered = generations.filter((gen) => {
    const matchesFilter = 
      filterStatus === "ALL" || 
      gen.curationStatus === filterStatus;

    const matchesSearch = 
      gen.productInfo.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      gen.scenePrompt.narrativeAngle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      gen.modelTarget.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="flex flex-col h-full bg-cyber-900/60 border-r border-slate-800/80">
      
      {/* Queue Header & Filters */}
      <div className="p-4 border-b border-slate-800/80 space-y-3 bg-cyber-800/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              Curation Stream
            </h2>
            <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-mono font-semibold">
              {generations.length} Renders
            </span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by product, angle, model..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950/70 border border-slate-700/60 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          {[
            { id: "ALL", label: "All" },
            { id: "NEEDS_REVIEW", label: "Pending" },
            { id: "APPROVED", label: "Approved" },
            { id: "REJECTED", label: "Rejected" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterStatus(tab.id)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all shrink-0 ${
                filterStatus === tab.id
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-slate-800/60 text-slate-400 hover:text-slate-200 hover:bg-slate-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Generation Cards Stream */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        {filtered.length === 0 ? (
          <div className="py-12 text-center text-slate-500 space-y-2">
            <Filter className="w-8 h-8 mx-auto opacity-40 text-slate-400" />
            <p className="text-xs">No generations match the filter criteria.</p>
          </div>
        ) : (
          filtered.map((gen) => {
            const isSelected = gen.id === activeGenerationId;
            const isApproved = gen.curationStatus === "APPROVED";
            const isRejected = gen.curationStatus === "REJECTED";

            return (
              <div
                key={gen.id}
                onClick={() => onSelectGeneration(gen.id)}
                className={`group cursor-pointer rounded-xl p-3 border transition-all relative overflow-hidden ${
                  isSelected
                    ? "bg-cyber-800/90 border-indigo-500 shadow-md shadow-indigo-500/10 ring-1 ring-indigo-500/50"
                    : "bg-cyber-800/40 border-slate-800/80 hover:bg-cyber-800/70 hover:border-slate-700"
                }`}
              >
                {/* Active Indicator Accent Bar */}
                {isSelected && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-500 to-emerald-400" />
                )}

                <div className="flex gap-3">
                  {/* Thumbnail / Aspect Preview */}
                  <div className="relative w-16 h-24 rounded-lg overflow-hidden shrink-0 bg-slate-950 border border-slate-800 group-hover:border-slate-700 transition-colors">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={gen.thumbnailUrl}
                      alt={gen.productInfo.productName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute bottom-1 right-1 px-1 py-0.2 bg-black/80 rounded text-[9px] font-mono text-slate-300">
                      9:16
                    </div>
                    {isApproved && (
                      <div className="absolute top-1 left-1 bg-emerald-500 text-white rounded-full p-0.5 shadow">
                        <CheckCircle2 className="w-3 h-3" />
                      </div>
                    )}
                  </div>

                  {/* Metadata & Scores */}
                  <div className="flex-1 min-w-0 space-y-1.5">
                    
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-white truncate group-hover:text-indigo-300 transition-colors">
                        {gen.productInfo.productName.split("—")[0]}
                      </span>
                      
                      {isApproved ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                          <CheckCircle2 className="w-3 h-3" /> C2PA Ready
                        </span>
                      ) : isRejected ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-400 bg-rose-500/10 px-1.5 py-0.5 rounded border border-rose-500/20">
                          <XCircle className="w-3 h-3" /> Rejected
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
                          <Clock className="w-3 h-3" /> Review
                        </span>
                      )}
                    </div>

                    <p className="text-[11px] text-slate-400 line-clamp-1 font-medium">
                      {gen.scenePrompt.narrativeAngle}
                    </p>

                    {/* Model Target & Voice Tag */}
                    <div className="flex items-center gap-1.5 flex-wrap text-[10px]">
                      <span className="px-1.5 py-0.5 rounded bg-slate-900 text-indigo-300 border border-slate-700/80 font-mono">
                        {gen.modelTarget.split(" ")[0]}
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-700/80 flex items-center gap-1">
                        <Volume2 className="w-2.5 h-2.5 text-emerald-400" />
                        {gen.scenePrompt.voiceProfile.voiceName.split("-")[0]}
                      </span>
                    </div>

                    {/* Metric Badges */}
                    <div className="flex items-center justify-between pt-1 border-t border-slate-800/60 text-[10px]">
                      <span className="text-slate-400 flex items-center gap-1">
                        <Flame className="w-3 h-3 text-emerald-400" />
                        Authenticity: <strong className="text-emerald-300">{gen.metrics.authenticityScore}%</strong>
                      </span>
                      <span className="text-slate-400 font-mono">
                        Entropy: <strong className="text-indigo-300">{gen.scenePrompt.entropyScore}%</strong>
                      </span>
                    </div>

                  </div>
                </div>

              </div>
            );
          })
        )}
      </div>

      {/* Queue Footer Stats */}
      <div className="p-3 border-t border-slate-800/80 bg-cyber-950/80 text-xs text-slate-400 flex items-center justify-between">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>ISO/IEC 24638 Compliant</span>
        </span>
        <span className="font-mono text-[11px] text-indigo-400">
          Anti-Gravity v3.8
        </span>
      </div>

    </div>
  );
}
