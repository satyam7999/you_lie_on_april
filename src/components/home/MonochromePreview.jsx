"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Eye } from "lucide-react";
import MonochromeToColorImage from "@/components/media/MonochromeToColorImage";

export default function MonochromePreview() {
  const [inColor, setInColor] = useState(false);

  return (
    <section className="relative py-24 sm:py-32 px-6 bg-ivory overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-petal mb-3">
              01 · Teaser — The Story
            </p>
            <h2 className="font-serif text-4xl sm:text-6xl font-semibold tracking-tight text-obsidian">
              From Monochrome{" "}
              <span className="italic font-normal text-petal">to Color</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setInColor((prev) => !prev)}
            className="self-start md:self-auto inline-flex items-center gap-2.5 rounded-full border border-obsidian/15 bg-white/85 px-5 py-2.5 text-xs font-mono uppercase tracking-wider text-obsidian hover:border-petal transition-colors shadow-sm"
          >
            <Eye className="h-3.5 w-3.5 text-petal" />
            <span>{inColor ? "Return to Monochrome" : "Awaken Spring Color"}</span>
          </button>
        </div>

        {/* Interactive Split Teaser Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-obsidian/12 shadow-xl bg-obsidian">
          {/* Left Panel: Artwork with interactive monochrome-to-color transition */}
          <div className="lg:col-span-7 relative p-4 sm:p-6 flex flex-col justify-between">
            <MonochromeToColorImage
              src={inColor ? "/images/sakura-poster.png" : "/images/monochrome-tree.png"}
              alt="From monochrome silence to pastel cherry-blossom spring"
              aspectClass="aspect-[16/10]"
              forceColor={inColor}
            />
            <div className="mt-4 flex items-center justify-between px-2 text-ivory/75 font-mono text-[11px] uppercase tracking-wider">
              <span>{inColor ? "24-Color Palette · Allegro" : "Before April · 54 BPM"}</span>
              <span>{inColor ? "/images/sakura-poster.png" : "/images/monochrome-tree.png"}</span>
            </div>
          </div>

          {/* Right Panel: Editorial Story Hook */}
          <motion.div
            animate={{
              background: inColor
                ? "linear-gradient(135deg, #FFF0F4 0%, #F4A7B9 48%, #F2C98A 100%)"
                : "linear-gradient(135deg, #F6F5F2 0%, #DFDFE4 100%)",
            }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative p-8 sm:p-11 text-obsidian flex flex-col justify-between"
          >
            <div className="space-y-4">
              <span className="inline-block font-mono text-[10px] uppercase tracking-[0.22em] px-3 py-1 rounded-full border border-obsidian/20 bg-white/60 text-obsidian">
                {inColor ? "Full-Color Spring" : "Monochrome Silence"}
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight">
                &ldquo;A world where piano keys make no sound.&rdquo;
              </h3>
              <p className="text-sm sm:text-base text-obsidian/75 leading-relaxed">
                Scroll through four GSAP-choreographed chapters where black-and-white
                ink dissolves into Sakura Blush, Golden Sunset, and April Sky.
              </p>
            </div>

            <div className="mt-10 flex items-center justify-between pt-6 border-t border-obsidian/15">
              <span className="font-mono text-xs text-obsidian/65">
                CHAPTERS 01 — 04
              </span>
              <Link
                href="/story"
                className="group inline-flex items-center gap-2.5 rounded-full bg-obsidian text-ivory px-6 py-3 text-sm font-medium hover:bg-petal transition-colors"
              >
                <span>Explore The Story</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
