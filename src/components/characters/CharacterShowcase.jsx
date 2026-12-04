"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Maximize2 } from "lucide-react";
import { CHARACTERS } from "@/data/aprilData";
import CharacterModal, { CharacterMotif } from "./CharacterModal";
import ParallaxTiltCard from "@/components/media/ParallaxTiltCard";
import RevealImage from "@/components/media/RevealImage";

export default function CharacterShowcase() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      const match = CHARACTERS.find((c) => c.id === hash);
      if (match) setSelected(match);
    }
  }, []);

  return (
    <section className="relative min-h-screen bg-ivory pt-32 pb-24 px-6 overflow-hidden">
      <div className="music-staff-bg absolute inset-0 opacity-50 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Editorial Header */}
        <header className="mb-16 max-w-3xl space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-petal">
            Movement III · The Ensemble
          </p>
          <h1 className="font-serif text-5xl sm:text-7xl font-semibold tracking-tight text-obsidian leading-[0.98]">
            Hearts in{" "}
            <span className="italic font-normal text-petal">Harmony</span>
          </h1>
          <p className="text-base sm:text-lg text-obsidian/70 leading-relaxed">
            Four youths standing at the intersection of music, unspoken love, and
            fleeting time. Hover to tilt each spotlight card or click to unfold
            their motif, color aura, and arc.
          </p>
        </header>

        {/* Bento Editorial Grid with 3D ParallaxTiltCard & RevealImage */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7">
          {CHARACTERS.map((char, idx) => (
            <motion.div
              key={char.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="md:col-span-6"
            >
              <ParallaxTiltCard
                id={char.id}
                layoutId={`character-card-${char.id}`}
                glareColor={`${char.auraHex}38`}
                className="group rounded-[2rem] border border-obsidian/12 bg-white/88 backdrop-blur-sm p-6 sm:p-8 shadow-sm hover:shadow-2xl transition-shadow duration-300"
              >
                <button
                  type="button"
                  onClick={() => setSelected(char)}
                  className="w-full text-left flex flex-col justify-between gap-6 focus:outline-none"
                >
                  <RevealImage
                    src={char.image}
                    alt={`${char.name} — ${char.role}`}
                    aspectClass="aspect-[16/9]"
                    tag={`${char.stats.opus} · ${char.role}`}
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian">
                        {char.name}
                      </h2>
                      <p className="text-xs text-obsidian/55 mt-0.5">
                        {char.japanese} · {char.instrument}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-obsidian/10 bg-ivory/90 p-2.5 shrink-0">
                      <CharacterMotif
                        motif={char.motif}
                        primary={char.auraHex}
                        secondary={char.secondaryHex}
                        className="h-10 w-14"
                      />
                    </div>
                  </div>

                  <p className="font-serif italic text-xl text-obsidian/85 leading-snug">
                    &ldquo;{char.quote}&rdquo;
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-obsidian/10">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-obsidian/65">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: char.auraHex }}
                      />
                      <span>{char.auraName}</span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-petal">
                      <span>Inspect Arc</span>
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              </ParallaxTiltCard>
            </motion.div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 rounded-3xl border border-obsidian/12 bg-white/75 p-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-april">
              Next Movement
            </p>
            <h3 className="font-serif text-3xl italic text-obsidian mt-1">
              Hear the classical pieces that bound them together.
            </h3>
          </div>
          <Link
            href="/music"
            className="group inline-flex items-center gap-2.5 rounded-full bg-obsidian text-ivory px-7 py-3.5 text-sm font-medium hover:bg-petal transition-colors"
          >
            <span>Enter Concert Hall</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      <CharacterModal character={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
