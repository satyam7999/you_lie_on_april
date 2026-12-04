"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Sparkles } from "lucide-react";
import { STORY_CHAPTERS } from "@/data/aprilData";
import EpisodeArcCard from "./EpisodeArcCard";

gsap.registerPlugin(ScrollTrigger);

export default function ColorShiftTimeline() {
  const containerRef = useRef(null);
  const bgRef = useRef(null);
  const progressBarRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !containerRef.current || !bgRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".story-card");

      // Continuous overall scroll progress bar
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });
      }

      // Smoothly bleed background palette as each chapter enters viewport
      cards.forEach((card, idx) => {
        const chapter = STORY_CHAPTERS[idx];
        ScrollTrigger.create({
          trigger: card,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => {
            setActiveIndex(idx);
            gsap.to(bgRef.current, {
              backgroundColor: chapter.palette.bg,
              color: chapter.palette.text,
              duration: 0.9,
              ease: "power2.out",
            });
          },
          onEnterBack: () => {
            setActiveIndex(idx);
            gsap.to(bgRef.current, {
              backgroundColor: chapter.palette.bg,
              color: chapter.palette.text,
              duration: 0.9,
              ease: "power2.out",
            });
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const currentChapter = STORY_CHAPTERS[activeIndex] || STORY_CHAPTERS[0];
  const isLight = activeIndex === STORY_CHAPTERS.length - 1;

  return (
    <div ref={containerRef} className="relative">
      <div
        ref={bgRef}
        style={{
          backgroundColor: STORY_CHAPTERS[0].palette.bg,
          color: STORY_CHAPTERS[0].palette.text,
        }}
        className="relative min-h-screen transition-colors duration-700 pt-32 pb-28 px-6"
      >
        {/* Ambient radial bloom that intensifies as color returns */}
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none transition-opacity duration-1000"
          style={{
            opacity: activeIndex === 0 ? 0 : 0.7,
            background: `radial-gradient(circle at 78% 24%, ${currentChapter.palette.accent}24 0%, transparent 50%), radial-gradient(circle at 18% 78%, #7FA6D61E 0%, transparent 48%)`,
          }}
        />

        {/* Fixed Musical Progress Meter on desktop */}
        <aside
          aria-label="Movement scroll progress"
          className="hidden xl:flex fixed left-8 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-4"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-60 [writing-mode:vertical-rl] rotate-180">
            Color Spectrum
          </span>
          <div className="relative h-44 w-[2px] bg-current/15 rounded-full overflow-hidden">
            <div
              ref={progressBarRef}
              style={{
                transform: "scaleY(0)",
                transformOrigin: "top center",
                backgroundColor: currentChapter.palette.accent,
              }}
              className="absolute inset-0 w-full rounded-full"
            />
          </div>
          <span className="font-mono text-[11px] font-medium">
            0{activeIndex + 1}
          </span>
        </aside>

        <div className="relative z-10 mx-auto max-w-5xl">
          {/* Header */}
          <header className="mb-20 space-y-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-current/20 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em]">
              <Sparkles
                className="h-3.5 w-3.5"
                style={{ color: currentChapter.palette.accent }}
              />
              <span>Movement II · The Story</span>
            </div>

            <h1 className="font-serif text-5xl sm:text-7xl font-semibold leading-[0.98] tracking-tight">
              From Monochrome{" "}
              <span
                className="italic font-normal transition-colors duration-700"
                style={{ color: currentChapter.palette.accent }}
              >
                to Spring
              </span>
            </h1>

            <p className="text-base sm:text-lg opacity-75 max-w-2xl leading-relaxed">
              Scroll through the four movements of Kousei Arima&apos;s emotional
              transformation—starting in stark black-and-white silence before
              Sakura Blush, April Sky, and Golden Hour bleed back into the score.
            </p>

            {/* Quick Movement Jump Pills */}
            <div className="flex flex-wrap gap-2 pt-2">
              {STORY_CHAPTERS.map((chap, idx) => (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    const el = document.querySelector(`[data-chapter-id="${chap.id}"]`);
                    el?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className={`rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-all ${
                    activeIndex === idx
                      ? "border-current bg-current/10 font-semibold"
                      : "border-current/15 opacity-60 hover:opacity-100"
                  }`}
                >
                  0{idx + 1} · {chap.title.split(" ").slice(-1)[0]}
                </button>
              ))}
            </div>
          </header>

          {/* 4 Narrative Chapters */}
          <div className="space-y-20 sm:space-y-28">
            {STORY_CHAPTERS.map((chapter, index) => (
              <EpisodeArcCard
                key={chapter.id}
                chapter={chapter}
                index={index}
                isLight={isLight}
              />
            ))}
          </div>

          {/* Next Chapter Links */}
          <div className="mt-24 pt-12 border-t border-current/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] opacity-60">
                Continue the Performance
              </p>
              <h3 className="font-serif text-3xl italic mt-1">
                Meet the four musicians who shaped this spring.
              </h3>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/characters"
                className={`group inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-medium transition-colors ${
                  isLight
                    ? "bg-obsidian text-ivory hover:bg-petal"
                    : "bg-ivory text-obsidian hover:bg-sakura"
                }`}
              >
                <span>The Ensemble</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/music"
                className="inline-flex items-center gap-2 rounded-full border border-current/25 px-6 py-3 text-sm font-medium hover:border-sakura transition-colors"
              >
                <span>The Resonance</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
