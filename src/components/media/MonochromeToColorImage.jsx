"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function MonochromeToColorImage({
  src = "/images/monochrome-tree.png",
  alt = "Boy at grand piano and girl playing violin beside a cherry blossom tree",
  className = "",
  aspectClass = "aspect-[16/10]",
  forceColor = null,
}) {
  const containerRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    if (forceColor !== null) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !containerRef.current || !imgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        {
          filter: "grayscale(100%) contrast(1.22) brightness(0.92)",
          scale: 1.06,
        },
        {
          filter: "grayscale(0%) contrast(1.02) brightness(1)",
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            end: "bottom 35%",
            scrub: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [forceColor]);

  const manualStyle =
    forceColor === null
      ? undefined
      : {
          filter: forceColor
            ? "grayscale(0%) saturate(1.18) sepia(0.08) hue-rotate(-6deg)"
            : "grayscale(100%) contrast(1.2)",
          transition: "filter 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
        };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-3xl ${aspectClass} bg-obsidian ${className}`}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        style={manualStyle}
        className="h-full w-full object-cover will-change-[filter,transform]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent" />
    </div>
  );
}
