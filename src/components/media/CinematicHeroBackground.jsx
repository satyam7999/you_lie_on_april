"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

const SakuraCanvas = dynamic(() => import("@/components/three/SakuraCanvas"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-[#1F1A26] to-obsidian" />
  ),
});

export default function CinematicHeroBackground({
  src = "/hero.mp4",
}) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 24;
      const ny = (e.clientY / window.innerHeight - 0.5) * 16;
      setParallax({ x: nx, y: ny });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-obsidian">
      {/* Mouse-reactive parallax video layer */}
      <div
        style={{
          transform: `translate3d(${-parallax.x * 0.55}px, ${-parallax.y * 0.55}px, 0) scale(1.06)`,
        }}
        className="absolute inset-[-4%] transition-transform duration-300 ease-out"
      >
        <video
          src={src}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-90"
        />
      </div>

      {/* Warm twilight & golden-hour atmospheric blend layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/65 via-[#18131E]/35 to-obsidian/88 mix-blend-multiply" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(242,201,138,0.18)_0%,rgba(244,167,185,0.1)_42%,rgba(14,17,23,0.75)_100%)]" />

      {/* Interactive 3D Falling Sakura Petals */}
      <SakuraCanvas count={115} palette="spring" className="absolute inset-0 z-10" />
    </div>
  );
}
