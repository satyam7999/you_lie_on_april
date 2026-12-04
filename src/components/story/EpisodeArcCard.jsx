"use client";

import { motion } from "framer-motion";
import RevealImage from "@/components/media/RevealImage";
import MonochromeToColorImage from "@/components/media/MonochromeToColorImage";

function ChapterMotif({ motif, accent }) {
  if (motif === "metronome") {
    return (
      <svg viewBox="0 0 80 80" className="h-12 w-12" fill="none">
        <path
          d="M24 68L35 16H45L56 68H24Z"
          stroke={accent}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <line x1="40" y1="62" x2="56" y2="24" stroke={accent} strokeWidth="2" strokeLinecap="round" />
        <circle cx="50" cy="38" r="3.5" fill={accent} />
      </svg>
    );
  }
  if (motif === "violin") {
    return (
      <svg viewBox="0 0 80 80" className="h-12 w-12" fill="none">
        <path
          d="M40 12V68M33 26C25 28 24 38 31 43C24 49 26 62 40 62C54 62 56 49 49 43C56 38 55 28 47 26"
          stroke={accent}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <line x1="18" y1="54" x2="62" y2="22" stroke="#F2C98A" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (motif === "rain") {
    return (
      <svg viewBox="0 0 80 80" className="h-12 w-12" fill="none">
        <line x1="22" y1="18" x2="16" y2="38" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
        <line x1="38" y1="14" x2="31" y2="44" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
        <line x1="54" y1="20" x2="47" y2="48" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
        <line x1="65" y1="28" x2="60" y2="46" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
        <ellipse cx="40" cy="62" rx="22" ry="6" stroke={accent} strokeWidth="1.4" strokeDasharray="3 3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 80 80" className="h-12 w-12" fill="none">
      {[0, 72, 144, 216, 288].map((deg) => (
        <path
          key={deg}
          d="M40 40C35 28 36 16 40 14C44 16 45 28 40 40Z"
          fill={accent}
          fillOpacity="0.28"
          stroke={accent}
          strokeWidth="1.3"
          transform={`rotate(${deg} 40 40)`}
        />
      ))}
      <circle cx="40" cy="40" r="4" fill="#F2C98A" />
    </svg>
  );
}

export default function EpisodeArcCard({ chapter, index, isLight }) {
  return (
    <motion.article
      data-chapter-id={chapter.id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`story-card relative rounded-[2rem] border p-7 sm:p-11 transition-colors duration-700 backdrop-blur-md ${
        isLight
          ? "border-obsidian/15 bg-white/85 text-obsidian shadow-[0_24px_60px_rgba(232,111,140,0.12)]"
          : "border-white/12 bg-white/[0.04] text-ivory shadow-2xl"
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Visual Still Column */}
        <div className={`lg:col-span-5 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
          {index === 0 ? (
            <MonochromeToColorImage
              src={chapter.image}
              alt={chapter.title}
              aspectClass="aspect-[4/3]"
            />
          ) : (
            <RevealImage
              src={chapter.image}
              alt={chapter.title}
              aspectClass="aspect-[4/3]"
              tag={chapter.index}
            />
          )}
        </div>

        {/* Narrative Text Column */}
        <div className={`lg:col-span-7 space-y-4 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="font-mono text-[10px] uppercase tracking-[0.22em] px-3 py-1 rounded-full border"
                style={{
                  borderColor: `${chapter.palette.accent}66`,
                  color: chapter.palette.accent,
                }}
              >
                {chapter.index} · {chapter.palette.badge}
              </span>
              <span className="font-mono text-[11px] opacity-60">
                {chapter.episode}
              </span>
            </div>

            <div
              className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${
                isLight ? "border-obsidian/10 bg-ivory" : "border-white/10 bg-black/25"
              }`}
            >
              <ChapterMotif motif={chapter.motif} accent={chapter.palette.accent} />
            </div>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight">
            {chapter.title}
          </h2>
          <p
            className="font-serif italic text-xl sm:text-2xl"
            style={{ color: chapter.palette.accent }}
          >
            {chapter.subtitle}
          </p>

          <p
            className={`text-sm sm:text-base leading-relaxed pt-1 ${
              isLight ? "text-obsidian/75" : "text-ivory/75"
            }`}
          >
            {chapter.summary}
          </p>

          <blockquote
            className={`mt-5 border-l-2 pl-5 py-1 font-serif italic text-lg sm:text-xl ${
              isLight ? "text-obsidian/90" : "text-ivory/90"
            }`}
            style={{ borderColor: chapter.palette.accent }}
          >
            &ldquo;{chapter.quote}&rdquo;
          </blockquote>

          <div className="pt-2 flex items-center justify-between font-mono text-[11px] opacity-60">
            <span>0{index + 1} / 04</span>
            <span>{chapter.tempo}</span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
