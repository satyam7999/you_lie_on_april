"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function RevealImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  aspectClass = "aspect-[16/10]",
  caption,
  tag,
}) {
  const wrapperRef = useRef(null);
  const clipRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !wrapperRef.current || !clipRef.current || !imgRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top 82%",
          once: true,
        },
      });

      tl.fromTo(
        clipRef.current,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.15,
          ease: "power3.out",
        },
        0
      ).fromTo(
        imgRef.current,
        { scale: 1.18 },
        {
          scale: 1,
          duration: 1.35,
          ease: "power3.out",
        },
        0
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <figure ref={wrapperRef} className={`relative ${className}`}>
      <div
        ref={clipRef}
        className={`relative overflow-hidden rounded-3xl ${aspectClass} bg-obsidian/10`}
      >
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
        />
        {tag && (
          <span className="absolute top-4 left-4 rounded-full bg-obsidian/70 backdrop-blur-md border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory">
            {tag}
          </span>
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-wider opacity-65">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
