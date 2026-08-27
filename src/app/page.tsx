"use client";

import React, { useState, useEffect } from "react";
import { 
  ProjectState, 
  VideoGeneration, 
  CurationStatus,
  IngestedProduct
} from "@/types";
import { Header } from "@/components/dashboard/Header";
import { GenerationQueue } from "@/components/dashboard/GenerationQueue";
import { AuthenticityVideoPlayer } from "@/components/dashboard/AuthenticityVideoPlayer";
import { MicroExpressionRadar } from "@/components/dashboard/MicroExpressionRadar";
import { CurationActionBar } from "@/components/dashboard/CurationActionBar";
import { URLIngestionModal } from "@/components/dashboard/URLIngestionModal";
import { PromptStudioModal } from "@/components/dashboard/PromptStudioModal";
import { LegacyComparisonModal } from "@/components/dashboard/LegacyComparisonModal";
import { C2PAMetadataModal } from "@/components/dashboard/C2PAMetadataModal";
import { Loader2, Sparkles, Film } from "lucide-react";

export default function DashboardPage() {
  const [state, setState] = useState<ProjectState | null>(null);
  const [activeGenerationId, setActiveGenerationId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Modals
  const [isIngestOpen, setIsIngestOpen] = useState(false);
  const [isPromptStudioOpen, setIsPromptStudioOpen] = useState(false);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [isC2PAOpen, setIsC2PAOpen] = useState(false);

  // Initial Fetch
  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch("/api/projects");
        if (res.ok) {
          const data: ProjectState = await res.json();
          setState(data);
          if (data.generations.length > 0) {
            setActiveGenerationId(data.generations[0].id);
          }
        }
      } catch (err) {
        console.error("Failed to load initial state:", err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  const activeGeneration = state?.generations.find(g => g.id === activeGenerationId) || state?.generations[0] || null;

  const handleUpdateStatus = async (status: CurationStatus, notes?: string) => {
    if (!activeGeneration) return;
    try {
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          generationId: activeGeneration.id,
          status,
          notes
        })
      });
      if (res.ok) {
        const data = await res.json();
        setState(prev => {
          if (!prev) return prev;
          return {
            ...prev,
            generations: prev.generations.map(g => g.id === data.generation.id ? data.generation : g)
          };
        });
      }
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  const handleRegenerate = async () => {
    if (!activeGeneration) return;
    try {
      const res = await fetch("/api/render-video", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          promptId: activeGeneration.scenePromptId,
          modelTarget: activeGeneration.modelTarget
        })
      });
      if (res.ok) {
        const data = await res.json();
        setState(prev => {
          if (!prev) return prev;
          return {
            ...prev,
            generations: [data.generation, ...prev.generations]
          };
        });
        setActiveGenerationId(data.generation.id);
      }
    } catch (err) {
      console.error("Failed to regenerate:", err);
    }
  };

  const handleIngestSuccess = (data: { product: IngestedProduct; generations?: VideoGeneration[] }) => {
    fetch("/api/projects")
      .then(res => res.json())
      .then((updated: ProjectState) => {
        setState(updated);
        if (updated.generations.length > 0) {
          setActiveGenerationId(updated.generations[0].id);
        }
        setIsIngestOpen(false);
      });
  };

  if (isLoading || !state) {
    return (
      <div className="min-h-screen bg-[#090d16] flex flex-col items-center justify-center space-y-4">
        <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-600/20 border border-indigo-500/40">
          <Loader2 className="w-8 h-8 text-emerald-400 animate-spin" />
        </div>
        <div className="text-center space-y-1">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">Fastlane Authenticity Engine</h2>
          <p className="text-xs text-slate-400 font-mono">Initializing Anti-Homogenization Pipeline...</p>
        </div>
      </div>
    );
  }

  const approvedCount = state.generations.filter(g => g.curationStatus === "APPROVED").length;

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col">
      
      {/* Engine Top Navigation */}
      <Header
        onOpenIngest={() => setIsIngestOpen(true)}
        onOpenPromptStudio={() => setIsPromptStudioOpen(true)}
        onOpenComparison={() => setIsComparisonOpen(true)}
        totalGenerations={state.generations.length}
        approvedCount={approvedCount}
      />

      {/* Main Split-View Curation Studio */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden min-h-[calc(100vh-65px)]">
        
        {/* Left Column: Generation Queue Stream (Col Span 3) */}
        <aside className="lg:col-span-3 h-full border-r border-slate-800/80 overflow-y-auto">
          <GenerationQueue
            generations={state.generations}
            activeGenerationId={activeGeneration?.id || null}
            onSelectGeneration={(id) => setActiveGenerationId(id)}
          />
        </aside>

        {/* Center & Right Columns */}
        {activeGeneration ? (
          <>
            {/* Center Column: Interactive Video Player & Curation Action Bar (Col Span 5) */}
            <section className="lg:col-span-5 p-4 flex flex-col justify-start space-y-4 bg-cyber-900/40 border-r border-slate-800/80 overflow-y-auto max-h-[calc(100vh-65px)]">
              <div className="w-full flex justify-center">
                <AuthenticityVideoPlayer
                  generation={activeGeneration}
                  onOpenC2PA={() => setIsC2PAOpen(true)}
                />
              </div>

              {/* Bottom Human-In-The-Loop Curation Bar */}
              <CurationActionBar
                generation={activeGeneration}
                onUpdateStatus={handleUpdateStatus}
                onRegenerate={handleRegenerate}
                onOpenC2PA={() => setIsC2PAOpen(true)}
              />
            </section>

            {/* Right Column: Authenticity Radar & Anti-Homogenization Telemetry (Col Span 4) */}
            <aside className="lg:col-span-4 p-4 overflow-y-auto bg-cyber-900/20 max-h-[calc(100vh-65px)]">
              <MicroExpressionRadar
                generation={activeGeneration}
                onOpenPromptStudio={() => setIsPromptStudioOpen(true)}
              />
            </aside>
          </>
        ) : (
          <div className="lg:col-span-9 flex items-center justify-center p-12 text-center text-slate-500">
            <div className="space-y-3">
              <Film className="w-12 h-12 mx-auto text-slate-600" />
              <h3 className="text-base font-bold text-slate-300">No Generation Selected</h3>
              <p className="text-xs text-slate-400">Ingest a product URL or select a render from the queue.</p>
              <button
                onClick={() => setIsIngestOpen(true)}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow"
              >
                + Ingest Product URL
              </button>
            </div>
          </div>
        )}

      </main>

      {/* Modals */}
      <URLIngestionModal
        isOpen={isIngestOpen}
        onClose={() => setIsIngestOpen(false)}
        onIngestSuccess={handleIngestSuccess}
      />

      {activeGeneration && (
        <>
          <PromptStudioModal
            isOpen={isPromptStudioOpen}
            onClose={() => setIsPromptStudioOpen(false)}
            prompt={activeGeneration.scenePrompt}
            product={activeGeneration.productInfo}
          />

          <LegacyComparisonModal
            isOpen={isComparisonOpen}
            onClose={() => setIsComparisonOpen(false)}
            generation={activeGeneration}
          />

          <C2PAMetadataModal
            isOpen={isC2PAOpen}
            onClose={() => setIsC2PAOpen(false)}
            generation={activeGeneration}
          />
        </>
      )}

    </div>
  );
}