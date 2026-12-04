"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { MailOpen, Feather, Send, RotateCcw, Trash2, ArrowLeft } from "lucide-react";
import { LETTER_PARAGRAPHS, INITIAL_SPRING_NOTES } from "@/data/aprilData";
import PetalConfetti from "./PetalConfetti";

gsap.registerPlugin(ScrollTrigger);

const SakuraCanvas = dynamic(() => import("@/components/three/SakuraCanvas"), {
  ssr: false,
});

const STORAGE_KEY = "ylia-spring-notes-v1";
const PETAL_COLORS = [
  { hex: "#F4A7B9", label: "Sakura Blush" },
  { hex: "#7FA6D6", label: "April Sky" },
  { hex: "#F2C98A", label: "Golden Hour" },
];

export default function InteractiveLetter() {
  const [unfolded, setUnfolded] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [notes, setNotes] = useState(INITIAL_SPRING_NOTES);
  const [author, setAuthor] = useState("");
  const [message, setMessage] = useState("");
  const [selectedColor, setSelectedColor] = useState(PETAL_COLORS[0].hex);

  const artworkWrapRef = useRef(null);
  const artworkImgRef = useRef(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setNotes(parsed);
        }
      }
    } catch {
      // Fallback safely to initial notes if storage is unavailable
    }
  }, []);

  // Scroll-linked watercolor petal dissolve effect on /images/petal-hug.png
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !artworkWrapRef.current || !artworkImgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        artworkImgRef.current,
        { opacity: 0.96, scale: 1, filter: "blur(0px)" },
        {
          opacity: 0.45,
          scale: 1.09,
          filter: "blur(2px)",
          ease: "none",
          scrollTrigger: {
            trigger: artworkWrapRef.current,
            start: "top 35%",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, artworkWrapRef);

    return () => ctx.revert();
  }, []);

  const persistNotes = (nextNotes) => {
    setNotes(nextNotes);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextNotes));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleUnfold = () => {
    setUnfolded(true);
    setBurstKey((prev) => prev + 1);
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    const trimmedMsg = message.trim();
    if (!trimmedMsg) return;

    const now = new Date();
    const dateStr = now.toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
    });

    const newNote = {
      id: `custom-${Date.now()}`,
      author: author.trim() || "Anonymous Listener",
      message: trimmedMsg,
      date: dateStr,
      color: selectedColor,
      isCustom: true,
    };

    persistNotes([newNote, ...notes]);
    setAuthor("");
    setMessage("");
    setBurstKey((prev) => prev + 1);
  };

  const handleRemoveNote = (id) => {
    persistNotes(notes.filter((n) => n.id !== id));
  };

  return (
    <section className="relative min-h-screen bg-ivory pt-32 pb-28 px-6 overflow-hidden">
      {/* Sheet-music parchment background & gentle 3D/CSS sakura */}
      <div className="music-staff-bg absolute inset-0 opacity-60 pointer-events-none" />
      <SakuraCanvas
        count={52}
        palette="gentle"
        className="fixed inset-0 z-0 opacity-75"
      />
      <PetalConfetti burstKey={burstKey} />

      <div className="relative z-20 mx-auto max-w-4xl space-y-16">
        {/* Header */}
        <header className="text-center space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-petal">
            Movement V · Spring Without You
          </p>
          <h1 className="font-serif text-5xl sm:text-7xl font-semibold text-obsidian leading-[0.98]">
            The Final{" "}
            <span className="italic font-normal text-petal">Letter</span>
          </h1>
          <p className="mx-auto max-w-xl text-base text-obsidian/70 leading-relaxed">
            A quiet ivory parchment folded in April. Unseal the letter to read
            Kaori&apos;s postscript, then leave your own Spring Note among the
            floating petals below.
          </p>
        </header>

        {/* Scroll-linked dissolving watercolor centerpiece */}
        <div
          ref={artworkWrapRef}
          className="relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-obsidian/12 bg-ivory shadow-[0_24px_70px_rgba(14,17,23,0.08)] aspect-[16/10]"
        >
          <img
            ref={artworkImgRef}
            src="/images/petal-hug.png"
            alt="Minimalist ivory watercolor farewell surrounded by sakura petals"
            className="h-full w-full object-cover will-change-[transform,opacity,filter]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ivory via-transparent to-transparent opacity-65" />
          <span className="absolute bottom-4 left-6 font-mono text-[10px] uppercase tracking-[0.22em] text-obsidian/65">
            IVORY WATERCOLOR · POSTSCRIPT
          </span>
        </div>

        {/* Interactive Unfolding Letter */}
        <div className="relative">
          <AnimatePresence mode="wait">
            {!unfolded ? (
              <motion.div
                key="sealed-envelope"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -10 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto max-w-2xl rounded-[2rem] border border-obsidian/15 bg-gradient-to-br from-[#FFFDF9] to-[#F9EFE8] p-10 sm:p-16 text-center shadow-[0_24px_70px_rgba(14,17,23,0.08)]"
              >
                <button
                  type="button"
                  onClick={handleUnfold}
                  aria-label="Unfold the final letter"
                  className="group mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full border-4 border-sakura/60 bg-petal text-ivory shadow-xl shadow-petal/25 transition-transform duration-300 hover:scale-105 active:scale-95"
                >
                  <MailOpen className="h-9 w-9 transition-transform group-hover:-translate-y-0.5" />
                </button>

                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-obsidian/55">
                  Addressed to: Kousei Arima
                </p>
                <h2 className="font-serif italic text-3xl sm:text-4xl text-obsidian mt-3">
                  &ldquo;Just one tiny, gentle lie in April.&rdquo;
                </h2>

                <div className="mt-9">
                  <button
                    type="button"
                    onClick={handleUnfold}
                    className="inline-flex items-center gap-3 rounded-full bg-obsidian text-ivory px-8 py-4 text-sm font-medium hover:bg-petal transition-colors shadow-lg shadow-obsidian/15"
                  >
                    <Feather className="h-4 w-4" />
                    <span>Unfold the Letter</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.article
                key="unfolded-parchment"
                initial={{ opacity: 0, scaleY: 0.85, y: 20 }}
                animate={{ opacity: 1, scaleY: 1, y: 0 }}
                exit={{ opacity: 0, scaleY: 0.9 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "top center" }}
                className="relative rounded-[2rem] border border-obsidian/15 bg-[#FFFDF9]/95 backdrop-blur-md p-8 sm:p-14 shadow-[0_28px_80px_rgba(14,17,23,0.09)]"
              >
                <div className="hidden sm:block absolute left-10 top-8 bottom-8 w-[1px] bg-petal/25" />

                <div className="sm:pl-8 space-y-6">
                  <div className="flex items-center justify-between gap-4 pb-6 border-b border-obsidian/10">
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-petal">
                      Postscript · February 18 → April
                    </span>
                    <button
                      type="button"
                      onClick={() => setUnfolded(false)}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-obsidian/55 hover:text-petal transition-colors"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Fold Envelope</span>
                    </button>
                  </div>

                  {LETTER_PARAGRAPHS.map((para, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.55, delay: 0.12 + idx * 0.09 }}
                      className="space-y-3"
                    >
                      {para.salutation && (
                        <p className="font-serif italic text-2xl sm:text-3xl text-obsidian font-semibold">
                          {para.salutation}
                        </p>
                      )}
                      {para.text && (
                        <p className="font-serif text-xl sm:text-[1.4rem] leading-[1.7] text-obsidian/85">
                          {para.text}
                        </p>
                      )}
                      {para.closing && (
                        <p className="font-serif italic text-xl sm:text-2xl text-petal pt-4">
                          {para.closing}
                        </p>
                      )}
                      {para.signature && (
                        <p className="font-serif font-semibold text-xl sm:text-2xl text-obsidian pt-2 text-right">
                          {para.signature}
                        </p>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>

        {/* Leave a Spring Note Guestbook Wall */}
        <section className="space-y-10 pt-8 border-t border-obsidian/12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-april mb-2">
                Community Guestbook · Saved Locally
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-obsidian">
                Leave a{" "}
                <span className="italic font-normal text-petal">Spring Note</span>
              </h2>
            </div>
            <p className="font-mono text-xs text-obsidian/55">
              {notes.length} floating {notes.length === 1 ? "petal" : "petals"} pinned
            </p>
          </div>

          <form
            onSubmit={handleAddNote}
            className="rounded-3xl border border-obsidian/12 bg-white/80 backdrop-blur-md p-6 sm:p-8 shadow-sm space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="note-author"
                  className="block font-mono text-[10px] uppercase tracking-[0.2em] text-obsidian/60 mb-2"
                >
                  Your Name / Initials
                </label>
                <input
                  id="note-author"
                  type="text"
                  maxLength={40}
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g., Listener in April"
                  className="w-full rounded-xl border border-obsidian/15 bg-ivory/70 px-4 py-2.5 text-sm text-obsidian placeholder:text-obsidian/35 focus:outline-none focus:border-petal"
                />
              </div>

              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-obsidian/60 mb-2">
                  Petal Tint
                </span>
                <div className="flex items-center gap-2.5 h-[42px]">
                  {PETAL_COLORS.map((c) => (
                    <button
                      key={c.hex}
                      type="button"
                      onClick={() => setSelectedColor(c.hex)}
                      aria-label={`Select ${c.label}`}
                      className={`h-8 w-8 rounded-full border-2 transition-transform ${
                        selectedColor === c.hex
                          ? "border-obsidian scale-110"
                          : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="note-message"
                className="block font-mono text-[10px] uppercase tracking-[0.2em] text-obsidian/60 mb-2"
              >
                Your Spring Reflection
              </label>
              <textarea
                id="note-message"
                rows={3}
                maxLength={220}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a short memory, favorite piece, or note for spring..."
                className="w-full rounded-2xl border border-obsidian/15 bg-ivory/70 px-4 py-3 text-sm text-obsidian placeholder:text-obsidian/35 focus:outline-none focus:border-petal resize-none"
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] text-obsidian/50">
                {message.length}/220 characters
              </span>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-obsidian text-ivory px-6 py-2.5 text-xs font-mono uppercase tracking-wider hover:bg-petal transition-colors"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Pin Petal Note</span>
              </button>
            </div>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {notes.map((note, idx) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.3) }}
                style={{
                  borderColor: `${note.color}66`,
                }}
                className="animate-float-gentle rounded-3xl border bg-white/85 backdrop-blur-sm p-6 shadow-sm flex flex-col justify-between min-h-[180px]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: note.color }}
                    />
                    <span className="font-mono text-[10px] uppercase tracking-wider text-obsidian/50">
                      {note.date}
                    </span>
                  </div>
                  <p className="font-serif italic text-lg text-obsidian/90 leading-relaxed">
                    &ldquo;{note.message}&rdquo;
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-obsidian/10 flex items-center justify-between">
                  <span className="font-mono text-xs font-medium text-obsidian/70">
                    — {note.author}
                  </span>
                  {note.isCustom && (
                    <button
                      type="button"
                      onClick={() => handleRemoveNote(note.id)}
                      aria-label="Remove custom note"
                      className="text-obsidian/40 hover:text-petal transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <div className="pt-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-obsidian/20 bg-white/75 px-6 py-3 text-sm font-medium text-obsidian hover:border-petal hover:bg-sakura/20 transition-all"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to The Overture</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
