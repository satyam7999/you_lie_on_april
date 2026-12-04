"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Volume2, VolumeX, Music2 } from "lucide-react";
import { NAV_LINKS } from "@/data/aprilData";
import { useAmbience } from "./AmbienceProvider";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isPlaying, toggleAmbience } = useAmbience();

  const isDarkRoute = pathname === "/music" || pathname === "/story";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const navTheme = isDarkRoute
    ? "bg-obsidian/80 text-ivory border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
    : scrolled
      ? "bg-ivory/82 text-obsidian border-obsidian/10 shadow-[0_8px_32px_rgba(14,17,23,0.06)]"
      : "bg-ivory/55 text-obsidian border-obsidian/10";

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 pt-4 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto mx-auto max-w-6xl rounded-full border backdrop-blur-xl transition-all duration-500 px-5 sm:px-7 py-3 flex items-center justify-between ${navTheme}`}
        >
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus:outline-none"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-petal/40 bg-sakura/15 text-petal transition-transform duration-300 group-hover:scale-105">
              <Music2 className="h-4 w-4" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-lg sm:text-xl font-bold tracking-tight">
                Shigatsu
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] opacity-65">
                Opus 04 · April
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-1.5 text-sm font-medium transition-colors duration-300 rounded-full ${
                    active
                      ? isDarkRoute
                        ? "text-ivory"
                        : "text-obsidian"
                      : isDarkRoute
                        ? "text-ivory/65 hover:text-ivory"
                        : "text-obsidian/65 hover:text-obsidian"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className={`absolute inset-0 rounded-full -z-10 ${
                        isDarkRoute
                          ? "bg-sakura/20 border border-sakura/35"
                          : "bg-sakura/30 border border-petal/30"
                      }`}
                    />
                  )}
                  <span className="font-mono text-[10px] mr-1.5 opacity-60">
                    {link.num}
                  </span>
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Controls: Ambience & Mobile Menu */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleAmbience}
              aria-label={isPlaying ? "Mute spring ambience" : "Play spring ambience"}
              className={`flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider border transition-all duration-300 ${
                isPlaying
                  ? "border-petal/50 bg-petal/15 text-petal"
                  : isDarkRoute
                    ? "border-white/15 bg-white/5 text-ivory/80 hover:border-sakura/50"
                    : "border-obsidian/15 bg-obsidian/5 text-obsidian/80 hover:border-petal/50"
              }`}
            >
              {isPlaying ? (
                <>
                  <Volume2 className="h-3.5 w-3.5 animate-pulse" />
                  <span className="hidden sm:inline">Playing</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Ambience</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation drawer" : "Open navigation drawer"}
              className={`md:hidden flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                isDarkRoute
                  ? "border-white/15 bg-white/5 text-ivory"
                  : "border-obsidian/15 bg-obsidian/5 text-obsidian"
              }`}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed inset-x-4 top-24 z-50 rounded-3xl border p-6 backdrop-blur-2xl md:hidden ${
              isDarkRoute
                ? "bg-obsidian/95 text-ivory border-white/15 shadow-2xl"
                : "bg-ivory/95 text-obsidian border-obsidian/15 shadow-2xl"
            }`}
          >
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3.5 transition-colors ${
                      active
                        ? "bg-sakura/25 text-petal font-semibold"
                        : isDarkRoute
                          ? "hover:bg-white/5 text-ivory/80"
                          : "hover:bg-obsidian/5 text-obsidian/80"
                    }`}
                  >
                    <span className="font-serif text-2xl italic">{link.label}</span>
                    <span className="font-mono text-xs opacity-60">{link.num}</span>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
