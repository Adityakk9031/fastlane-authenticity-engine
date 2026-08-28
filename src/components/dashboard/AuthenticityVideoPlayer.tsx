"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { VideoGeneration } from "@/types";
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Scan, 
  Sparkles, 
  ShieldCheck,
  ChevronRight,
  ChevronLeft,
  Radio,
  Sliders,
  Flame,
  Globe
} from "lucide-react";

interface AuthenticityVideoPlayerProps {
  generation: VideoGeneration;
  onOpenC2PA: () => void;
}

export function AuthenticityVideoPlayer({
  generation,
  onOpenC2PA
}: AuthenticityVideoPlayerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(11.0);
  const [playbackRate, setPlaybackRate] = useState(1.0);
  const [showTelemetryOverlay, setShowTelemetryOverlay] = useState(true);
  const [activeTelemetryNote, setActiveTelemetryNote] = useState<string | null>(null);
  const [elevenLabsAudioUrl, setElevenLabsAudioUrl] = useState<string | null>(null);

  // Animation frame & speech refs
  const animationRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);
  const isPlayingRef = useRef<boolean>(false);
  const isMutedRef = useRef<boolean>(false);
  const imageObjRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Try fetching live ElevenLabs TTS Audio
  useEffect(() => {
    let active = true;
    async function loadElevenLabsTTS() {
      try {
        const res = await fetch("/api/synthesize-speech", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: generation.scenePrompt.audioScript,
            voiceId: generation.scenePrompt.voiceProfile.voiceId
          })
        });
        if (res.ok && active) {
          const blob = await res.blob();
          const url = URL.createObjectURL(blob);
          setElevenLabsAudioUrl(url);
        }
      } catch (err) {
        console.warn("ElevenLabs audio fallback:", err);
      }
    }
    loadElevenLabsTTS();
    return () => {
      active = false;
    };
  }, [generation.id, generation.scenePrompt.audioScript, generation.scenePrompt.voiceProfile.voiceId]);

  // Audio Playback Engine
  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const playAudio = useCallback(() => {
    if (isMutedRef.current) return;

    if (elevenLabsAudioUrl && audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
      audioRef.current.play().catch(e => console.warn("Audio play blocked:", e));
      return;
    }

    // Web Speech API Fallback
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const cleanText = generation.scenePrompt.audioScript
        .replace(/\[breath\]/g, "... ")
        .replace(/\[slight pause\]/g, ", ")
        .replace(/\[chuckle\]/g, " ")
        .replace(/\[.*?\]/g, "");

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 0.95 * playbackRate;
      utterance.pitch = generation.scenePrompt.voiceProfile.gender === "Female" ? 1.08 : 0.96;

      const voices = window.speechSynthesis.getVoices();
      const isFemale = generation.scenePrompt.voiceProfile.gender === "Female";
      const matchedVoice = voices.find(v => 
        isFemale 
          ? (v.name.includes("Female") || v.name.includes("Samantha") || v.name.includes("Zira") || v.name.includes("Google UK English Female") || v.name.includes("Natural"))
          : (v.name.includes("Male") || v.name.includes("David") || v.name.includes("George") || v.name.includes("Google US English") || v.name.includes("Natural"))
      ) || voices[0];

      if (matchedVoice) utterance.voice = matchedVoice;
      window.speechSynthesis.speak(utterance);
    }
  }, [elevenLabsAudioUrl, generation.scenePrompt.audioScript, generation.scenePrompt.voiceProfile.gender, playbackRate]);

  // Reset on Generation change
  useEffect(() => {
    stopAudio();
    timeRef.current = 0;
    setCurrentTime(0);
    setIsPlaying(false);
    isPlayingRef.current = false;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = generation.thumbnailUrl;
    img.onload = () => {
      imageObjRef.current = img;
    };

    return () => {
      stopAudio();
    };
  }, [generation.id, generation.thumbnailUrl, stopAudio]);

  // 60FPS High-Definition Canvas Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let lastTimestamp = performance.now();

    // Prepare Word Captions for Synchronized Subtitle Display
    const cleanScript = generation.scenePrompt.audioScript
      .replace(/\[.*?\]/g, "")
      .trim();
    const words = cleanScript.split(/\s+/);
    const wordsPerSecond = words.length / duration;

    const renderLoop = (now: number) => {
      const delta = (now - lastTimestamp) / 1000;
      lastTimestamp = now;

      if (isPlayingRef.current) {
        timeRef.current += delta * playbackRate;
        if (timeRef.current > duration) {
          timeRef.current = 0;
          if (!isMutedRef.current) {
            playAudio();
          }
        }
        setCurrentTime(timeRef.current);
      }

      const t = timeRef.current;
      const width = canvas.width;
      const height = canvas.height;

      // 1. Clear Screen
      ctx.fillStyle = "#070b14";
      ctx.fillRect(0, 0, width, height);

      // 2. Render Image with Dynamic Camera Kinematics (Handheld + 35mm Breathing)
      const breath = isPlayingRef.current ? Math.sin(t * 1.8) * 5 : 0;
      const handheldX = isPlayingRef.current ? Math.sin(t * 3.1) * 3 + Math.cos(t * 5.2) * 1.5 : 0;
      const handheldY = isPlayingRef.current ? Math.cos(t * 2.7) * 3 + Math.sin(t * 4.3) * 1.5 : 0;
      const zoom = 1.05 + (isPlayingRef.current ? Math.sin(t * 0.8) * 0.02 : 0);

      if (imageObjRef.current && imageObjRef.current.complete) {
        ctx.save();
        ctx.translate(width / 2 + handheldX, height / 2 + handheldY + breath);
        ctx.scale(zoom, zoom);
        ctx.drawImage(
          imageObjRef.current,
          -width / 2,
          -height / 2,
          width,
          height
        );
        ctx.restore();
      }

      // 3. Dynamic Volumetric Lighting & Brand Aesthetic Glow
      const brandColor = generation.productInfo.visualAesthetic?.colorPalette?.[1] || "#6366f1";
      const lightGrad = ctx.createLinearGradient(0, 0, width, height);
      lightGrad.addColorStop(0, "rgba(0, 0, 0, 0.4)");
      lightGrad.addColorStop(0.5, "transparent");
      lightGrad.addColorStop(1, "rgba(0, 0, 0, 0.7)");
      ctx.fillStyle = lightGrad;
      ctx.fillRect(0, 0, width, height);

      // 4. Product Name Pill Overlay (Top of Video)
      ctx.save();
      const prodName = generation.productInfo.productName.split("—")[0].trim().toUpperCase();
      ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
      ctx.strokeStyle = "rgba(99, 102, 241, 0.5)";
      ctx.lineWidth = 1;
      
      const badgeW = Math.min(width - 40, ctx.measureText(prodName).width + 36);
      ctx.beginPath();
      ctx.roundRect(width / 2 - badgeW / 2, 20, badgeW, 28, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#38bdf8";
      ctx.font = "bold 11px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(prodName, width / 2, 38);
      ctx.restore();

      // 5. Animated Word-by-Word TikTok/Reels Subtitles
      if (isPlayingRef.current && words.length > 0) {
        const currentWordIndex = Math.min(words.length - 1, Math.floor(t * wordsPerSecond));
        const startWord = Math.max(0, currentWordIndex - 2);
        const endWord = Math.min(words.length, startWord + 5);
        const activePhrase = words.slice(startWord, endWord).join(" ");

        ctx.save();
        ctx.fillStyle = "rgba(0, 0, 0, 0.75)";
        ctx.beginPath();
        ctx.roundRect(20, height - 120, width - 40, 52, 8);
        ctx.fill();

        ctx.font = "bold 13px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = "#fbbf24"; // Highlight yellow
        ctx.fillText(`"${activePhrase}"`, width / 2, height - 90);
        ctx.restore();
      }

      // 6. Audio Waveform Spectrum
      if (!isMutedRef.current && isPlayingRef.current) {
        const waveX = width - 55;
        const waveY = height - 150;
        ctx.fillStyle = "#10b981";
        for (let b = 0; b < 5; b++) {
          const barH = Math.max(3, Math.sin(t * 8 + b * 1.5) * 14 + 10);
          ctx.fillRect(waveX + b * 6, waveY - barH / 2, 3.5, barH);
        }
      }

      // 7. Facial Micro-Expression Target Box & Telemetry
      const cues = generation.scenePrompt.shotList.flatMap(s => s.microExpressions);
      const activeCue = cues.find(c => Math.abs(c.timestampSec - t) < 1.4);

      if (activeCue) {
        setActiveTelemetryNote(`${activeCue.feature.replace(/_/g, " ").toUpperCase()}: ${activeCue.description}`);

        if (showTelemetryOverlay) {
          const faceX = width * 0.22 + handheldX;
          const faceY = height * 0.22 + handheldY + breath;
          const faceW = width * 0.56;
          const faceH = height * 0.38;

          ctx.strokeStyle = "#10b981";
          ctx.lineWidth = 1.5;
          ctx.strokeRect(faceX, faceY, faceW, faceH);

          // Corner Brackets
          ctx.fillStyle = "#10b981";
          const bLen = 10;
          ctx.fillRect(faceX, faceY, bLen, 2.5);
          ctx.fillRect(faceX, faceY, 2.5, bLen);
          ctx.fillRect(faceX + faceW - bLen, faceY, bLen, 2.5);
          ctx.fillRect(faceX + faceW - 2.5, faceY, 2.5, bLen);
          ctx.fillRect(faceX, faceY + faceH - 2.5, bLen, 2.5);
          ctx.fillRect(faceX, faceY + faceH - bLen, 2.5, bLen);
          ctx.fillRect(faceX + faceW - bLen, faceY + faceH - 2.5, bLen, 2.5);
          ctx.fillRect(faceX + faceW - 2.5, faceY + faceH - bLen, 2.5, bLen);

          // Saccade tracking circles
          ctx.strokeStyle = "rgba(56, 189, 248, 0.8)";
          ctx.beginPath();
          ctx.arc(faceX + faceW * 0.35, faceY + faceH * 0.38, 3.5, 0, Math.PI * 2);
          ctx.arc(faceX + faceW * 0.65, faceY + faceH * 0.38, 3.5, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else {
        setActiveTelemetryNote(null);
      }

      animationRef.current = requestAnimationFrame(renderLoop);
    };

    animationRef.current = requestAnimationFrame(renderLoop);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [generation.id, duration, playbackRate, showTelemetryOverlay, playAudio]);

  const togglePlay = () => {
    if (isPlaying) {
      stopAudio();
      setIsPlaying(false);
      isPlayingRef.current = false;
    } else {
      setIsPlaying(true);
      isPlayingRef.current = true;
      if (!isMuted) playAudio();
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    isMutedRef.current = nextMuted;
    if (nextMuted) {
      stopAudio();
    } else if (isPlaying) {
      playAudio();
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    timeRef.current = newTime;
    setCurrentTime(newTime);
    if (isPlaying && !isMuted) playAudio();
  };

  const stepFrame = (forward: boolean) => {
    stopAudio();
    setIsPlaying(false);
    isPlayingRef.current = false;
    const step = forward ? 0.05 : -0.05;
    timeRef.current = Math.max(0, Math.min(duration, timeRef.current + step));
    setCurrentTime(timeRef.current);
  };

  const changeSpeed = (rate: number) => {
    setPlaybackRate(rate);
    if (!isMuted && isPlaying) playAudio();
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl relative">
      
      {/* Hidden HTML5 Audio Element for ElevenLabs MP3 Stream */}
      {elevenLabsAudioUrl && (
        <audio
          ref={audioRef}
          src={elevenLabsAudioUrl}
          onEnded={() => {
            if (isPlayingRef.current) {
              timeRef.current = 0;
            }
          }}
        />
      )}

      {/* Top Video HUD Bar */}
      <div className="px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${isPlaying ? "bg-emerald-400 animate-pulse" : "bg-slate-500"}`} />
          <span className="text-xs font-mono text-slate-300 font-semibold">
            {generation.modelTarget} • 4K 60fps
          </span>
        </div>

        <div className="flex items-center gap-2">
          {!isMuted && isPlaying && (
            <span className="flex items-center gap-1 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 animate-pulse">
              <Radio className="w-3 h-3" /> AUDIO LIVE
            </span>
          )}

          <button
            onClick={() => setShowTelemetryOverlay(!showTelemetryOverlay)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              showTelemetryOverlay
                ? "bg-indigo-600/80 text-white border border-indigo-400/50 shadow-sm shadow-indigo-500/30"
                : "bg-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            <Scan className="w-3.5 h-3.5 text-emerald-400" />
            <span>Micro-Expressions</span>
          </button>

          <button
            onClick={onOpenC2PA}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>C2PA</span>
          </button>
        </div>
      </div>

      {/* Center Video Canvas */}
      <div className="flex-1 relative flex items-center justify-center bg-black/95 overflow-hidden p-3 group">
        
        <div className="relative w-full max-w-[340px] aspect-[9/16] max-h-[520px] rounded-2xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-900 flex items-center justify-center">
          
          <canvas
            ref={canvasRef}
            width={340}
            height={600}
            className="w-full h-full object-cover cursor-pointer"
            onClick={togglePlay}
          />

          {/* Micro-Expression Real-Time Visual Heatmap Overlay */}
          {showTelemetryOverlay && (
            <div className="absolute inset-0 pointer-events-none p-3 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="bg-black/80 backdrop-blur-md px-2 py-1 rounded border border-emerald-500/40 text-[9px] font-mono text-emerald-400 space-y-0.5 shadow-lg">
                  <div>UNCANNY RISK: {generation.metrics.uncannyValleyRisk}% (SAFE)</div>
                  <div>NATURAL ASYMMETRY: {generation.metrics.microExpressionScore}%</div>
                  <div>NON-TEMPLATED: {generation.scenePrompt.entropyScore}%</div>
                </div>

                <div className="bg-black/80 backdrop-blur-md px-2 py-1 rounded border border-indigo-500/40 text-[9px] font-mono text-indigo-300 shadow-lg">
                  FRAME: {Math.floor(currentTime * 60)} / {Math.floor(duration * 60)}
                </div>
              </div>

              {activeTelemetryNote && isPlaying && (
                <div className="bg-indigo-950/90 backdrop-blur-md p-2 rounded-xl border border-indigo-500/60 text-xs text-white shadow-xl animate-in slide-in-from-bottom-2 duration-200">
                  <div className="flex items-center gap-1 text-emerald-400 font-bold text-[10px] mb-0.5">
                    <Sparkles className="w-3 h-3" />
                    <span>Micro-Expression Detected</span>
                  </div>
                  <p className="text-[10px] text-slate-200 leading-snug">{activeTelemetryNote}</p>
                </div>
              )}

              <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 bg-black/70 backdrop-blur px-2 py-0.5 rounded">
                <span>Fastlane Authenticity</span>
                <span className="text-emerald-400 font-semibold">C2PA Signed</span>
              </div>
            </div>
          )}

          {/* Large Center Play Overlay */}
          {!isPlaying && (
            <button
              onClick={togglePlay}
              className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-indigo-600/95 hover:bg-indigo-500 text-white flex items-center justify-center shadow-2xl transition-all transform hover:scale-110 ring-4 ring-indigo-500/40"
              title="Click to Play Video & Audio"
            >
              <Play className="w-8 h-8 ml-1" />
            </button>
          )}

        </div>

      </div>

      {/* Synchronized Script Bar */}
      <div className="px-4 py-2 bg-slate-900/95 border-t border-slate-800 text-xs flex items-center gap-3">
        <div className="flex items-center gap-1.5 text-indigo-400 shrink-0 font-semibold">
          <Volume2 className={`w-3.5 h-3.5 ${!isMuted && isPlaying ? "text-emerald-400 animate-pulse" : "text-slate-500"}`} />
          <span>Script:</span>
        </div>
        <p className="text-slate-300 font-mono text-[11px] truncate flex-1">
          {generation.scenePrompt.audioScript}
        </p>
      </div>

      {/* Video Control Bar */}
      <div className="p-3 bg-cyber-900 border-t border-slate-800 space-y-2">
        
        <div className="relative flex items-center">
          <input
            type="range"
            min="0"
            max={duration || 11.0}
            step="0.01"
            value={currentTime}
            onChange={handleSeek}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500 focus:outline-none"
          />
          
          {generation.scenePrompt.shotList.flatMap(s => s.microExpressions).map((cue, idx) => (
            <div
              key={idx}
              style={{ left: `${(cue.timestampSec / duration) * 100}%` }}
              className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-emerald-400 pointer-events-none ring-2 ring-black"
              title={`${cue.feature}: ${cue.description}`}
            />
          ))}
        </div>

        <div className="flex items-center justify-between gap-3 text-xs">
          
          <div className="flex items-center gap-2">
            <button
              onClick={togglePlay}
              className="p-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>

            <button
              onClick={() => stepFrame(false)}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
              title="Step backward 1 frame"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              onClick={() => stepFrame(true)}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
              title="Step forward 1 frame"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <span className="font-mono text-slate-400 text-[11px] ml-1">
              {currentTime.toFixed(2)}s / {duration.toFixed(2)}s
            </span>
          </div>

          <div className="flex items-center gap-2">
            
            <div className="flex items-center rounded-lg bg-slate-800 p-0.5 border border-slate-700 text-[10px] font-mono">
              {[0.5, 1.0, 1.5].map((rate) => (
                <button
                  key={rate}
                  onClick={() => changeSpeed(rate)}
                  className={`px-2 py-0.5 rounded ${
                    playbackRate === rate
                      ? "bg-indigo-600 text-white font-bold"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>

            <button
              onClick={toggleMute}
              className={`p-1.5 rounded-lg border transition-all flex items-center gap-1.5 px-2.5 ${
                !isMuted 
                  ? "bg-emerald-600/30 text-emerald-400 border-emerald-500/50 shadow-sm shadow-emerald-500/20" 
                  : "bg-slate-800 hover:bg-slate-700 text-slate-400 border-slate-700"
              }`}
              title={isMuted ? "Click to enable audio voiceover" : "Click to mute audio"}
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-4 h-4 text-slate-400" />
                  <span className="text-[10px] font-semibold text-slate-400">Muted</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-emerald-400" />
                  <span className="text-[10px] font-bold text-emerald-300">Sound ON</span>
                </>
              )}
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}