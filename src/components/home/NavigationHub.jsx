"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Disc3, Feather, Film, Users } from "lucide-react";
import { CHARACTERS, REPERTOIRE } from "@/data/aprilData";
import FilmstripMarquee from "@/components/media/FilmstripMarquee";
import RevealImage from "@/components/media/RevealImage";

export default function NavigationHub() {
  return (
    <div className="space-y-0">
      {/* 2. Cinema Filmstrip Gallery & Ensemble Strip -> /characters */}
      <section className="py-24 bg-[#F4EFE7] border-t border-obsidian/10 space-y-14">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-april mb-3 flex items-center gap-2">
                <Film className="h-3.5 w-3.5 text-petal" />
                <span>02 · Hub — Visual Filmstrip & The Ensemble</span>
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-obsidian">
                Four Hearts in{" "}
                <span className="italic font-normal text-petal">Harmony</span>
              </h2>
            </div>

            <Link
              href="/characters"
              className="group inline-flex items-center gap-2.5 rounded-full border border-obsidian/20 bg-ivory px-6 py-3 text-sm font-medium text-obsidian hover:border-petal hover:bg-sakura/20 transition-all self-start"
            >
              <Users className="h-4 w-4 text-petal" />
              <span>Meet The Ensemble</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Perforated 35mm Filmstrip Marquee with Click-to-Lightbox */}
        <FilmstripMarquee />

        {/* Compact Ensemble Preview Cards */}
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CHARACTERS.map((char, idx) => (
              <motion.div
                key={char.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative rounded-3xl border border-obsidian/10 bg-ivory p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between min-h-[240px]"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: char.auraHex }}
                    />
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-obsidian/50">
                      {char.stats.opus}
                    </span>
                  </div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-obsidian/55">
                    {char.role}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-obsidian mt-1">
                    {char.name}
                  </h3>
                  <p className="text-xs text-obsidian/60 mt-1">{char.japanese}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-obsidian/10">
                  <p className="font-serif italic text-sm text-obsidian/80 line-clamp-2">
                    &ldquo;{char.quote}&rdquo;
                  </p>
                  <Link
                    href={`/characters#${char.id}`}
                    className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-petal group-hover:gap-2.5 transition-all"
                  >
                    <span>Profile</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Dark Parallax Concert Stage Showcase -> /music */}
      <section className="relative py-28 px-6 bg-obsidian text-ivory overflow-hidden">
        <div className="absolute inset-0 opacity-40 pointer-events-none">
          <img
            src="/images/concert-stars.png"
            alt="Starry concert stage"
            className="h-full w-full object-cover animate-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-obsidian/65 to-obsidian" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-golden mb-3">
                03 · Hub — Concert Hall
              </p>
              <h2 className="font-serif text-4xl sm:text-6xl font-semibold">
                The Classical{" "}
                <span className="italic font-normal text-sakura">Resonance</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-ivory/75 max-w-xl">
                Step inside Towa Hall. Audition synthesized harmonic excerpts of
                Chopin, Saint-Saëns, Kreisler, and Beethoven with a live Web Audio
                waveform canvas.
              </p>
            </div>

            <Link
              href="/music"
              className="group inline-flex items-center gap-3 rounded-full bg-sakura text-obsidian px-7 py-3.5 text-sm font-semibold hover:bg-golden transition-colors self-start"
            >
              <Disc3 className="h-4 w-4 animate-spin [animation-duration:8s]" />
              <span>Open Concert Repertoire</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {REPERTOIRE.slice(0, 2).map((piece) => (
              <Link
                key={piece.id}
                href="/music"
                className="group rounded-3xl border border-white/15 bg-obsidian/70 backdrop-blur-xl hover:bg-white/[0.08] p-7 sm:p-8 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-golden">
                      {piece.opus} · {piece.keySignature}
                    </span>
                    <span className="font-mono text-xs text-ivory/50">
                      {piece.duration}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-ivory group-hover:text-sakura transition-colors">
                    {piece.title}
                  </h3>
                  <p className="text-sm text-ivory/65 mt-1">{piece.composer}</p>
                </div>

                <p className="mt-6 text-sm text-ivory/75 leading-relaxed border-t border-white/10 pt-5">
                  {piece.storySignificance}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Ivory Petal Teaser -> /letter */}
      <section className="relative py-24 sm:py-28 px-6 bg-ivory overflow-hidden">
        <div className="music-staff-bg absolute inset-0 opacity-50 pointer-events-none" />
        <div className="relative mx-auto max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 rounded-[2rem] border border-obsidian/15 bg-gradient-to-br from-[#FFFDF9] via-ivory to-[#FDF1F4] p-7 sm:p-12 shadow-[0_20px_70px_rgba(14,17,23,0.06)]">
            <div className="lg:col-span-5">
              <RevealImage
                src="/images/petal-hug.png"
                alt="Watercolor illustration surrounded by dissolving sakura petals"
                aspectClass="aspect-[4/3]"
                tag="POSTSCRIPT"
              />
            </div>

            <div className="lg:col-span-7 text-center lg:text-left space-y-5">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sakura/25 text-petal">
                <Feather className="h-5 w-5" />
              </div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-petal">
                04 · Hub — Postscript
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl italic text-obsidian leading-tight">
                &ldquo;Spring without you... is coming.&rdquo;
              </h2>
              <p className="text-sm sm:text-base text-obsidian/70 leading-relaxed">
                Unfold Kaori Miyazono&apos;s final letter and pin your own Spring Note
                to the floating cherry-blossom guestbook wall.
              </p>
              <div className="pt-2">
                <Link
                  href="/letter"
                  className="group inline-flex items-center gap-3 rounded-full bg-obsidian text-ivory px-8 py-4 text-sm font-medium hover:bg-petal transition-colors shadow-lg shadow-obsidian/10"
                >
                  <span>Unfold The Final Letter</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
