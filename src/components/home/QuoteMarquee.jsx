"use client";

import { QUOTES } from "@/data/aprilData";

export default function QuoteMarquee() {
  const repeated = [...QUOTES, ...QUOTES];

  return (
    <section
      aria-label="Series quotes marquee"
      className="relative overflow-hidden border-y border-obsidian/10 bg-obsidian text-ivory py-5"
    >
      <div className="flex w-max animate-marquee-slow hover:[animation-play-state:paused]">
        {repeated.map((item, idx) => (
          <div
            key={`${item.tag}-${idx}`}
            className="flex items-center gap-6 px-8 border-r border-white/10"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-sakura">
              {item.tag}
            </span>
            <p className="font-serif italic text-lg sm:text-xl text-ivory/95 whitespace-nowrap">
              &ldquo;{item.text}&rdquo;
            </p>
            <span className="font-mono text-xs text-golden/80 whitespace-nowrap">
              — {item.author}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
