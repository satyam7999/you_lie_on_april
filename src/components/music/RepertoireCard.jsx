"use client";

import { motion } from "framer-motion";
import { Play, Pause, Clock, Sparkles } from "lucide-react";

export default function RepertoireCard({
  piece,
  isSelected,
  isPlaying,
  onSelect,
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55 }}
      className={`group relative rounded-[2rem] border p-7 sm:p-8 transition-all duration-300 flex flex-col justify-between ${
        isSelected
          ? "border-sakura/60 bg-white/[0.07] shadow-[0_0_50px_rgba(244,167,185,0.12)]"
          : "border-white/12 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.05]"
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-4 mb-5">
          <span
            className="font-mono text-[10px] uppercase tracking-[0.22em] px-3 py-1 rounded-full border"
            style={{
              borderColor: `${piece.accent}55`,
              color: piece.accent,
            }}
          >
            {piece.opus} · {piece.keySignature}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ivory/55">
            <Clock className="h-3.5 w-3.5" />
            {piece.duration}
          </span>
        </div>

        <p className="font-mono text-xs uppercase tracking-wider text-golden/85">
          {piece.composer}
        </p>
        <h3 className="font-serif text-3xl font-semibold text-ivory mt-1">
          {piece.title}
        </h3>
        <p className="font-mono text-[11px] text-ivory/55 mt-2">
          {piece.tempo}
        </p>

        <p className="mt-5 text-sm text-ivory/75 leading-relaxed">
          {piece.storySignificance}
        </p>
      </div>

      <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-0.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-ivory/45 flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-golden" />
            {piece.sceneTag}
          </p>
          <p className="text-xs text-ivory/70">{piece.performer}</p>
        </div>

        <button
          type="button"
          onClick={() => onSelect(piece)}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-mono uppercase tracking-wider transition-all ${
            isSelected && isPlaying
              ? "bg-petal text-ivory shadow-md shadow-petal/30"
              : "border border-white/20 bg-white/5 text-ivory hover:bg-sakura hover:text-obsidian hover:border-sakura"
          }`}
        >
          {isSelected && isPlaying ? (
            <>
              <Pause className="h-3.5 w-3.5" />
              <span>Playing</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" />
              <span>Audition</span>
            </>
          )}
        </button>
      </div>
    </motion.article>
  );
}
