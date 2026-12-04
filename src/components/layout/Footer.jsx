"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "@/data/aprilData";

export default function Footer() {
  return (
    <footer className="relative bg-obsidian text-ivory border-t border-white/10 overflow-hidden">
      <div className="music-staff-dark absolute inset-0 opacity-35 pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          <div className="md:col-span-6 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-sakura">
              四月は君の嘘 · Shigatsu wa Kimi no Uso
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl italic leading-tight">
              &ldquo;Spring will be here soon. A season filled with color.&rdquo;
            </h2>
            <p className="text-sm text-ivory/65 max-w-md leading-relaxed">
              An editorial interactive tribute capturing the journey from monochrome
              silence to vibrant cherry-blossom resonance.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-golden">
              Movements
            </p>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-ivory/75 hover:text-sakura transition-colors"
                  >
                    <span className="font-mono text-[11px] text-ivory/40">
                      {link.num}
                    </span>
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-april">
              Concert Notes
            </p>
            <div className="text-sm text-ivory/65 space-y-2 font-mono text-xs">
              <p>KEY: G MINOR → MAJOR</p>
              <p>TEMPO: ALLEGRO CON FUOCO</p>
              <p>VENUE: TOWA CONCERT HALL</p>
              <p>SEASON: FLEETING APRIL</p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ivory/50 font-mono">
          <p>INSPIRED BY NAOSHI ARAKAWA&apos;S YOUR LIE IN APRIL</p>
          <p>THREE.JS · GSAP · FRAMER MOTION · WEB AUDIO</p>
        </div>
      </div>
    </footer>
  );
}
