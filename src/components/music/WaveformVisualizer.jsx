"use client";

import { useEffect, useRef } from "react";
import { Play, Square, Music } from "lucide-react";
import { audioEngine } from "@/lib/audioEngine";

export default function WaveformVisualizer({
  activePiece,
  isPlaying,
  onTogglePlay,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId;
    let phase = 0;
    const freqData = new Uint8Array(64);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const hasAudioData = isPlaying && audioEngine.getFrequencyData(freqData);
      const barCount = 56;
      const gap = w / barCount;
      const accent = activePiece?.accent || "#F4A7B9";

      // Subtle center staff line
      ctx.strokeStyle = "rgba(250, 247, 242, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();

      for (let i = 0; i < barCount; i++) {
        let amplitude;
        if (hasAudioData) {
          const bin = freqData[i % freqData.length] / 255;
          const wave = Math.sin(phase * 1.4 + i * 0.25) * 0.12 + 0.18;
          amplitude = Math.max(0.08, Math.min(1, bin * 1.25 + wave));
        } else if (isPlaying) {
          amplitude =
            0.22 +
            0.55 * Math.abs(Math.sin(phase * 1.8 + i * 0.22)) *
              Math.cos(phase * 0.7 + i * 0.11);
        } else {
          amplitude = 0.09 + 0.08 * Math.sin(phase * 0.5 + i * 0.28);
        }

        const barH = Math.max(4, amplitude * (h * 0.78));
        const x = i * gap + gap * 0.25;
        const barW = Math.max(2, gap * 0.48);
        const y = (h - barH) / 2;

        const gradient = ctx.createLinearGradient(0, y, 0, y + barH);
        gradient.addColorStop(0, accent);
        gradient.addColorStop(0.5, "#F2C98A");
        gradient.addColorStop(1, "#7FA6D6");

        ctx.fillStyle = isPlaying ? gradient : "rgba(244, 167, 185, 0.3)";
        ctx.beginPath();
        ctx.roundRect(x, y, barW, barH, 4);
        ctx.fill();
      }

      if (!prefersReduced) {
        phase += isPlaying ? 0.06 : 0.018;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [activePiece, isPlaying]);

  return (
    <div className="rounded-[2rem] border border-white/12 bg-white/[0.03] backdrop-blur-xl p-6 sm:p-8 shadow-2xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-golden">
            <Music className="h-3.5 w-3.5" />
            <span>
              {isPlaying ? "Now Resonating · Web Audio Synth" : "Select & Audition Motif"}
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ivory">
            {activePiece.composer} — {activePiece.title}
          </h2>
          <p className="font-mono text-xs text-ivory/60">
            {activePiece.opus} · {activePiece.keySignature} · {activePiece.tempo}
          </p>
        </div>

        <button
          type="button"
          onClick={onTogglePlay}
          className={`inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-xs font-mono uppercase tracking-wider font-semibold transition-all shrink-0 self-start sm:self-auto ${
            isPlaying
              ? "bg-petal text-ivory shadow-lg shadow-petal/30"
              : "bg-sakura text-obsidian hover:bg-golden"
          }`}
        >
          {isPlaying ? (
            <>
              <Square className="h-3.5 w-3.5 fill-current" />
              <span>Stop Motif</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Play Motif</span>
            </>
          )}
        </button>
      </div>

      {/* Live Canvas Waveform */}
      <div className="relative h-36 sm:h-44 w-full rounded-2xl bg-black/35 border border-white/10 overflow-hidden px-3 py-2">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Interactive Note Tap Keys for immediate musical feedback */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <span className="font-mono text-[11px] uppercase tracking-wider text-ivory/55">
          Touch keys to sound phrase notes:
        </span>
        <div className="flex items-center gap-1.5">
          {activePiece.notes.slice(0, 6).map((freq, idx) => (
            <button
              key={`${activePiece.id}-key-${idx}`}
              type="button"
              onClick={() => audioEngine.playPianoNote(freq, 1.4, 0.24)}
              className="h-9 w-9 rounded-lg border border-white/15 bg-white/[0.06] hover:bg-sakura hover:text-obsidian font-mono text-[10px] text-ivory/75 transition-all active:scale-95"
              title={`Play ${Math.round(freq)} Hz`}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
