"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";

export function CharacterMotif({ motif, primary, secondary, className = "h-16 w-16" }) {
  if (motif === "piano") {
    return (
      <svg viewBox="0 0 96 64" className={className} fill="none">
        <rect x="6" y="8" width="84" height="48" rx="6" stroke={primary} strokeWidth="1.6" />
        {[18, 30, 42, 54, 66, 78].map((x) => (
          <line key={x} x1={x} y1="8" x2={x} y2="56" stroke={primary} strokeOpacity="0.35" strokeWidth="1.2" />
        ))}
        {[15, 27, 51, 63, 75].map((x) => (
          <rect key={x} x={x} y="8" width="6" height="28" rx="1.5" fill={secondary} stroke={primary} strokeWidth="1" />
        ))}
      </svg>
    );
  }
  if (motif === "violin") {
    return (
      <svg viewBox="0 0 96 64" className={className} fill="none">
        <path
          d="M48 6V58M39 18C28 21 27 32 36 37C27 43 30 56 48 56C66 56 69 43 60 37C69 32 68 21 57 18"
          stroke={primary}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <line x1="20" y1="48" x2="76" y2="14" stroke={secondary} strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="48" cy="36" r="2.5" fill={secondary} />
      </svg>
    );
  }
  if (motif === "baseball") {
    return (
      <svg viewBox="0 0 96 64" className={className} fill="none">
        <circle cx="48" cy="32" r="24" stroke={primary} strokeWidth="1.8" />
        <path d="M35 12C43 22 43 42 35 52" stroke={secondary} strokeWidth="1.6" strokeDasharray="3 3" strokeLinecap="round" />
        <path d="M61 12C53 22 53 42 61 52" stroke={secondary} strokeWidth="1.6" strokeDasharray="3 3" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 96 64" className={className} fill="none">
      <circle cx="48" cy="32" r="22" stroke={primary} strokeWidth="1.8" />
      <polygon
        points="48,20 58,27 54,39 42,39 38,27"
        stroke={secondary}
        strokeWidth="1.5"
        fill={primary}
        fillOpacity="0.16"
      />
      <line x1="48" y1="10" x2="48" y2="20" stroke={primary} strokeWidth="1.3" />
      <line x1="58" y1="27" x2="68" y2="24" stroke={primary} strokeWidth="1.3" />
      <line x1="38" y1="27" x2="28" y2="24" stroke={primary} strokeWidth="1.3" />
    </svg>
  );
}

export default function CharacterModal({ character, onClose }) {
  useEffect(() => {
    if (!character) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [character, onClose]);

  return (
    <AnimatePresence>
      {character && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/70 backdrop-blur-md p-4 sm:p-6"
        >
          <motion.div
            layoutId={`character-card-${character.id}`}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`${character.name} profile`}
            className="relative w-full max-w-2xl rounded-[2rem] border border-obsidian/15 bg-ivory text-obsidian p-7 sm:p-10 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            {/* Aura Top Gradient */}
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 h-64 w-64 rounded-full blur-[80px] opacity-40 pointer-events-none"
              style={{ backgroundColor: character.auraHex }}
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close character profile"
              className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full border border-obsidian/15 bg-white/80 text-obsidian hover:bg-petal hover:text-ivory transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative space-y-6">
              {character.image && (
                <div className="overflow-hidden rounded-2xl border border-obsidian/10 aspect-[16/8]">
                  <img
                    src={character.image}
                    alt={character.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4">
                <div className="rounded-2xl border border-obsidian/10 bg-white/80 p-3">
                  <CharacterMotif
                    motif={character.motif}
                    primary={character.auraHex}
                    secondary={character.secondaryHex}
                    className="h-12 w-16"
                  />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-obsidian/55">
                    {character.role} · {character.japanese}
                  </p>
                  <h2 className="font-serif text-4xl font-semibold text-obsidian">
                    {character.name}
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-2xl border border-obsidian/10 bg-white/70 p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-obsidian/50">
                    Instrument / Motif
                  </p>
                  <p className="text-sm font-medium mt-1">{character.instrument}</p>
                </div>
                <div className="rounded-2xl border border-obsidian/10 bg-white/70 p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-obsidian/50">
                    Color Aura
                  </p>
                  <p className="text-sm font-medium mt-1 flex items-center gap-2">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: character.auraHex }}
                    />
                    {character.auraName}
                  </p>
                </div>
                <div className="rounded-2xl border border-obsidian/10 bg-white/70 p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-obsidian/50">
                    Season & Key
                  </p>
                  <p className="text-sm font-medium mt-1">{character.stats.motifKey}</p>
                </div>
              </div>

              <blockquote
                className="border-l-2 pl-5 py-1 font-serif italic text-xl sm:text-2xl text-obsidian/90"
                style={{ borderColor: character.auraHex }}
              >
                &ldquo;{character.quote}&rdquo;
              </blockquote>

              <p className="text-sm sm:text-base text-obsidian/75 leading-relaxed">
                {character.bio}
              </p>

              <div className="pt-4 border-t border-obsidian/10">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-obsidian/55 mb-3 flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-petal" />
                  Emotional Arc
                </p>
                <ol className="space-y-2.5">
                  {character.arc.map((step, i) => (
                    <li key={step} className="flex items-start gap-3 text-sm text-obsidian/80">
                      <span
                        className="font-mono text-xs font-semibold px-2 py-0.5 rounded-full text-obsidian"
                        style={{ backgroundColor: `${character.auraHex}35` }}
                      >
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
