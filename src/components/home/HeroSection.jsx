"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Music, Volume2, VolumeX, Sparkles } from "lucide-react";
import { useAmbience } from "@/components/layout/AmbienceProvider";
import CinematicHeroBackground from "@/components/media/CinematicHeroBackground";

export default function HeroSection() {
  const { isPlaying, toggleAmbience } = useAmbience();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 20;
      const ny = (e.clientY / window.innerHeight - 0.5) * 14;
      setOffset({ x: nx, y: ny });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-obsidian text-ivory pt-28 pb-16 px-6">
      {/* Animated Video Background + 3D Falling Sakura Petals */}
      <CinematicHeroBackground src="/hero.mp4" />

      {/* Foreground Editorial Content with subtle mouse parallax */}
      <div
        style={{
          transform: `translate3d(${-offset.x * 0.4}px, ${-offset.y * 0.4}px, 0)`,
        }}
        className="relative z-20 mx-auto max-w-5xl w-full text-center transition-transform duration-200 ease-out"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-obsidian/55 backdrop-blur-md px-4 py-1.5 mb-8 shadow-lg"
        >
          <span className="h-2 w-2 rounded-full bg-sakura animate-pulse" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ivory/90">
            四月は君の嘘 · Movement I — Overture
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl sm:text-7xl md:text-[5.5rem] leading-[0.98] tracking-tight text-ivory font-semibold drop-shadow-[0_12px_36px_rgba(0,0,0,0.55)]"
        >
          <span className="block">Your Lie in April</span>
          <span className="block mt-3 font-normal italic text-3xl sm:text-5xl md:text-[3.35rem] text-ivory/90">
            &ldquo;Was I able to live inside{" "}
            <span className="text-sakura underline decoration-golden/60 decoration-2 underline-offset-8">
              someone&apos;s heart?
            </span>
            &rdquo;
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-8 max-w-2xl text-base sm:text-lg text-ivory/80 leading-relaxed"
        >
          An interactive editorial journey from Kousei Arima&apos;s monochrome silence
          into Kaori Miyazono&apos;s fleeting, full-color spring—scored by Chopin,
          Saint-Saëns, and falling cherry blossoms.
        </motion.p>

        {/* Primary CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/story"
            className="group inline-flex items-center gap-3 rounded-full bg-sakura text-obsidian px-7 py-3.5 text-sm font-semibold shadow-xl shadow-black/30 hover:bg-golden transition-all duration-300"
          >
            <span>Enter the Story</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <Link
            href="/music"
            className="group inline-flex items-center gap-3 rounded-full border border-white/25 bg-obsidian/55 backdrop-blur-md text-ivory px-7 py-3.5 text-sm font-medium hover:border-sakura hover:bg-sakura/20 transition-all duration-300"
          >
            <Music className="h-4 w-4 text-sakura" />
            <span>Listen to Resonance</span>
          </Link>
        </motion.div>

        {/* Glassmorphic Ambience Toggle Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.5 }}
          style={{
            transform: `translate3d(${offset.x * 0.25}px, ${offset.y * 0.25}px, 0)`,
          }}
          className="mt-12 mx-auto max-w-md rounded-2xl border border-white/15 bg-obsidian/65 backdrop-blur-xl px-5 py-3.5 shadow-2xl flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3 text-left">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sakura/20 text-sakura">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/60">
                Spring Piano-Chime Ambience
              </p>
              <p className="text-xs sm:text-sm font-medium text-ivory">
                {isPlaying ? "G Major Arpeggio · Active" : "Synthesized Acoustic Motif"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleAmbience}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-mono uppercase tracking-wider transition-all ${
              isPlaying
                ? "bg-petal text-ivory shadow-md shadow-petal/25"
                : "bg-ivory text-obsidian hover:bg-sakura"
            }`}
          >
            {isPlaying ? (
              <>
                <Volume2 className="h-3.5 w-3.5" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5" />
                <span>Play</span>
              </>
            )}
          </button>
        </motion.div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-none">
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-ivory/65">
          Scroll to Explore Hub
        </span>
        <span className="h-8 w-[1px] bg-gradient-to-b from-sakura to-transparent" />
      </div>
    </section>
  );
}
