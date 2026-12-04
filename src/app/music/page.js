"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, Disc3 } from "lucide-react";
import { REPERTOIRE } from "@/data/aprilData";
import WaveformVisualizer from "@/components/music/WaveformVisualizer";
import RepertoireCard from "@/components/music/RepertoireCard";
import { audioEngine } from "@/lib/audioEngine";
import { useAmbience } from "@/components/layout/AmbienceProvider";

export default function MusicPage() {
  const [selectedPiece, setSelectedPiece] = useState(REPERTOIRE[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const { stopAll } = useAmbience();

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced) {
      const onMove = (e) => {
        setParallax({
          x: (e.clientX / window.innerWidth - 0.5) * 18,
          y: (e.clientY / window.innerHeight - 0.5) * 12,
        });
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      return () => {
        window.removeEventListener("pointermove", onMove);
        audioEngine.stopPiece();
      };
    }
    return () => {
      audioEngine.stopPiece();
    };
  }, []);

  const handleToggleMain = useCallback(() => {
    if (isPlaying) {
      audioEngine.stopPiece();
      setIsPlaying(false);
    } else {
      stopAll();
      audioEngine.startPiece(selectedPiece.notes, selectedPiece.bpm);
      setIsPlaying(true);
    }
  }, [isPlaying, selectedPiece, stopAll]);

  const handleSelectPiece = useCallback(
    (piece) => {
      if (selectedPiece.id === piece.id && isPlaying) {
        audioEngine.stopPiece();
        setIsPlaying(false);
        return;
      }
      stopAll();
      setSelectedPiece(piece);
      audioEngine.startPiece(piece.notes, piece.bpm);
      setIsPlaying(true);
    },
    [selectedPiece, isPlaying, stopAll]
  );

  return (
    <section className="relative min-h-screen bg-obsidian text-ivory pt-32 pb-24 px-6 overflow-hidden">
      {/* Animated Parallax Concert Stars Background */}
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(${-parallax.x * 0.5}px, ${-parallax.y * 0.5}px, 0) scale(1.06)`,
        }}
        className="fixed inset-[-4%] pointer-events-none transition-transform duration-300 ease-out opacity-40"
      >
        <img
          src="/images/concert-stars.png"
          alt="Concert grand piano under stardust"
          className="h-full w-full object-cover animate-ken-burns"
        />
      </div>
      <div className="fixed inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/70 to-obsidian pointer-events-none" />
      <div className="music-staff-dark fixed inset-0 opacity-35 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-6xl space-y-14">
        {/* Header */}
        <header className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-golden/30 bg-golden/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-golden">
            <Disc3 className="h-3.5 w-3.5" />
            <span>Movement IV · Concert Obsidian</span>
          </div>

          <h1 className="font-serif text-5xl sm:text-7xl font-semibold leading-[0.98]">
            The{" "}
            <span className="italic font-normal text-sakura">Resonance</span>
          </h1>

          <p className="text-base sm:text-lg text-ivory/75 leading-relaxed">
            Four classical cornerstones from Towa Concert Hall. Powered by pure
            Web Audio synthesis—press audition on any repertoire piece to hear its
            harmonic motif and watch the live frequency canvas respond.
          </p>
        </header>

        {/* Live Interactive Waveform Visualizer */}
        <WaveformVisualizer
          activePiece={selectedPiece}
          isPlaying={isPlaying}
          onTogglePlay={handleToggleMain}
        />

        {/* 4 Masterpieces Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REPERTOIRE.map((piece) => (
            <RepertoireCard
              key={piece.id}
              piece={piece}
              isSelected={selectedPiece.id === piece.id}
              isPlaying={isPlaying}
              onSelect={handleSelectPiece}
            />
          ))}
        </div>

        {/* Finale Link */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-sakura">
              Final Movement
            </p>
            <h2 className="font-serif text-3xl italic mt-1">
              After the last applause fades, one envelope remains.
            </h2>
          </div>

          <Link
            href="/letter"
            className="group inline-flex items-center gap-3 rounded-full bg-ivory text-obsidian px-7 py-3.5 text-sm font-semibold hover:bg-sakura transition-colors"
          >
            <span>Read The Final Letter</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
