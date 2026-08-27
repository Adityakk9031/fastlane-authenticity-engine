"use client";

import React, { useState } from "react";
import { 
  CheckCircle2, 
  XCircle, 
  RotateCw, 
  ShieldCheck, 
  Sparkles, 
  MessageSquare, 
  FileText,
  AlertCircle
} from "lucide-react";
import { VideoGeneration, CurationStatus } from "@/types";

interface CurationActionBarProps {
  generation: VideoGeneration;
  onUpdateStatus: (status: CurationStatus, notes?: string) => Promise<void>;
  onRegenerate: () => Promise<void>;
  onOpenC2PA: () => void;
}

export function CurationActionBar({
  generation,
  onUpdateStatus,
  onRegenerate,
  onOpenC2PA
}: CurationActionBarProps) {
  const [notes, setNotes] = useState(generation.reviewerNotes || "");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showNotesInput, setShowNotesInput] = useState(false);

  const handleApprove = async () => {
    setIsSubmitting(true);
    await onUpdateStatus("APPROVED", notes || "Passed human-in-the-loop review. Organic micro-expressions and zero template repetition verified.");
    setIsSubmitting(false);
  };

  const handleReject = async () => {
    setIsSubmitting(true);
    await onUpdateStatus("REJECTED", notes || "Flagged during visual review.");
    setIsSubmitting(false);
  };

  return (
    <div className="bg-cyber-900/90 border border-slate-800/80 rounded-2xl p-4 shadow-xl backdrop-blur-md space-y-3">
      
      {/* Reviewer Note Input (collapsible) */}
      {showNotesInput && (
        <div className="space-y-1 animate-in fade-in duration-200">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
            Reviewer Evaluation Notes:
          </label>
          <input
            type="text"
            placeholder="e.g., Natural brow furrow at 4.2s, skin lighting matches realistic kitchen bounce."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 font-mono"
          />
        </div>
      )}

      {/* Primary Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        
        {/* Left Status Indicator */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Curation Decision:</span>
            {generation.curationStatus === "APPROVED" ? (
              <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" /> Approved & C2PA Sealed
              </span>
            ) : generation.curationStatus === "REJECTED" ? (
              <span className="px-2.5 py-1 rounded-md bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-bold flex items-center gap-1.5">
                <XCircle className="w-3.5 h-3.5" /> Rejected
              </span>
            ) : (
              <span className="px-2.5 py-1 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-medium flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5" /> Pending Curation
              </span>
            )}
          </div>

          <button
            onClick={() => setShowNotesInput(!showNotesInput)}
            className="text-xs text-slate-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{showNotesInput ? "Hide Notes" : "Add Notes"}</span>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5">
          
          {/* Reject */}
          <button
            onClick={handleReject}
            disabled={isSubmitting}
            className="px-3.5 py-2 rounded-xl bg-slate-800/80 hover:bg-rose-950/40 text-slate-300 hover:text-rose-400 border border-slate-700 hover:border-rose-500/50 text-xs font-semibold flex items-center gap-1.5 transition-all"
          >
            <XCircle className="w-4 h-4 text-rose-400" />
            <span>Reject</span>
          </button>

          {/* Regenerate with High Entropy */}
          <button
            onClick={onRegenerate}
            disabled={isSubmitting}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-all hover:border-indigo-500/50"
          >
            <RotateCw className={`w-3.5 h-3.5 text-indigo-400 ${isSubmitting ? "animate-spin" : ""}`} />
            <span>Regenerate (New Entropy)</span>
          </button>

          {/* Approve & Tag C2PA */}
          <button
            onClick={handleApprove}
            disabled={isSubmitting}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/25 flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-200" />
            <span>Approve & Tag C2PA</span>
          </button>

        </div>

      </div>

    </div>
  );
}
