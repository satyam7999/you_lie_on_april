"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { GALLERY_STILLS } from "@/data/aprilData";

export default function FilmstripMarquee({ items = GALLERY_STILLS }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  const repeated = [...items, ...items];
  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev + 1) % items.length);
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) => (prev - 1 + items.length) % items.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, items.length]);

  return (
    <>
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative overflow-hidden bg-obsidian border-y border-white/15 py-5 select-none"
      >
        {/* Top 35mm sprocket perforations */}
        <div className="filmstrip-sprockets h-3 w-full mb-4 opacity-70" />

        <div
          className="flex w-max gap-6 px-4 animate-marquee-slow"
          style={{
            animationDuration: "46s",
            animationPlayState: isPaused ? "paused" : "running",
          }}
        >
          {repeated.map((still, idx) => {
            const realIndex = idx % items.length;
            return (
              <button
                key={`${still.id}-${idx}`}
                type="button"
                onClick={() => setSelectedIndex(realIndex)}
                className="group relative w-[290px] sm:w-[360px] shrink-0 text-left rounded-2xl border border-white/15 bg-black/50 overflow-hidden transition-transform duration-300 hover:-translate-y-1.5 focus:outline-none focus:ring-2 focus:ring-sakura"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={still.src}
                    alt={still.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent" />
                  <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-obsidian/70 text-ivory opacity-0 group-hover:opacity-100 transition-opacity border border-white/15">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                  <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.2em] text-golden">
                    {still.tag}
                  </span>
                </div>

                <div className="p-4 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-xl text-ivory font-semibold">
                      {still.title}
                    </h3>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ivory/55 mt-0.5">
                      {still.subtitle}
                    </p>
                  </div>
                  <span className="font-mono text-[10px] text-sakura uppercase tracking-wider">
                    Inspect
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom 35mm sprocket perforations */}
        <div className="filmstrip-sprockets h-3 w-full mt-4 opacity-70" />
      </div>

      {/* Full-Screen Cinema Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/92 backdrop-blur-xl p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-6 right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-ivory hover:bg-petal transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((prev) => (prev - 1 + items.length) % items.length);
              }}
              aria-label="Previous still"
              className="hidden sm:flex absolute left-6 z-20 h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-ivory hover:bg-sakura hover:text-obsidian transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full rounded-3xl border border-white/15 bg-black/50 overflow-hidden shadow-2xl"
            >
              <div className="aspect-[16/9] w-full bg-obsidian">
                <img
                  src={activeItem.src}
                  alt={activeItem.title}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 bg-obsidian/90">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-sakura">
                    {activeItem.tag} · {activeItem.subtitle}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-ivory font-semibold mt-1">
                    {activeItem.title}
                  </h3>
                  <p className="text-sm text-ivory/70 mt-1">{activeItem.caption}</p>
                </div>
                <span className="font-mono text-xs text-golden shrink-0">
                  {selectedIndex + 1} / {items.length}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((prev) => (prev + 1) % items.length);
              }}
              aria-label="Next still"
              className="hidden sm:flex absolute right-6 z-20 h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-ivory hover:bg-sakura hover:text-obsidian transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
