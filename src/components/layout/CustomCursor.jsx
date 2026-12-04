"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [data-cursor="pointer"]';
const TEXT_INPUT_SELECTOR =
  'input, textarea, select, [contenteditable="true"]';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);

  const rootRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const trailRef = useRef(null);

  useEffect(() => {
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const isFine = window.matchMedia("(pointer: fine)").matches;
    if (isCoarse || !isFine) return;

    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled || !dotRef.current || !ringRef.current || !rootRef.current) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let isVisible = false;
    let isHovering = false;
    let isTextInput = false;
    let lastTrailTime = 0;
    let lastX = -100;
    let lastY = -100;
    let particleToggle = 0;

    const ctx = gsap.context(() => {
      // Center transforms on cursor coordinates
      gsap.set([dotRef.current, ringRef.current], {
        xPercent: -50,
        yPercent: -50,
        opacity: 0,
      });

      // Instant inner dot & smooth trailing outer ring via GSAP quickTo
      const dotX = gsap.quickTo(dotRef.current, "x", {
        duration: 0.05,
        ease: "power3.out",
      });
      const dotY = gsap.quickTo(dotRef.current, "y", {
        duration: 0.05,
        ease: "power3.out",
      });
      const ringX = gsap.quickTo(ringRef.current, "x", {
        duration: prefersReducedMotion ? 0.05 : 0.28,
        ease: "power3.out",
      });
      const ringY = gsap.quickTo(ringRef.current, "y", {
        duration: prefersReducedMotion ? 0.05 : 0.28,
        ease: "power3.out",
      });

      const applyStateVisuals = (pressed = false) => {
        if (!isVisible || isTextInput) {
          gsap.to([dotRef.current, ringRef.current], {
            opacity: 0,
            duration: 0.18,
            overwrite: "auto",
          });
          return;
        }

        if (pressed) {
          gsap.to(ringRef.current, {
            scale: isHovering ? 1.55 : 0.85,
            duration: 0.14,
            ease: "power2.out",
            overwrite: "auto",
          });
          return;
        }

        if (isHovering) {
          gsap.to(ringRef.current, {
            opacity: 1,
            scale: 1.8,
            backgroundColor: "rgba(244, 167, 185, 0.12)",
            borderColor: "rgba(244, 167, 185, 0.85)",
            duration: 0.24,
            ease: "power3.out",
            overwrite: "auto",
          });
          gsap.to(dotRef.current, {
            opacity: 0,
            scale: 0,
            duration: 0.18,
            ease: "power2.out",
            overwrite: "auto",
          });
        } else {
          gsap.to(ringRef.current, {
            opacity: 1,
            scale: 1,
            backgroundColor: "rgba(244, 167, 185, 0)",
            borderColor: "rgba(244, 167, 185, 0.55)",
            duration: 0.24,
            ease: "power3.out",
            overwrite: "auto",
          });
          gsap.to(dotRef.current, {
            opacity: 1,
            scale: 1,
            duration: 0.18,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
      };

      const spawnTrailParticle = (x, y) => {
        if (prefersReducedMotion || !trailRef.current) return;
        const now = performance.now();
        const dist = Math.hypot(x - lastX, y - lastY);
        if (now - lastTrailTime < 46 || dist < 10) return;

        lastTrailTime = now;
        lastX = x;
        lastY = y;
        particleToggle = (particleToggle + 1) % 3;

        const el = document.createElement("span");
        const isPetal = particleToggle !== 2;
        const driftX = (Math.random() - 0.5) * 26;
        const rot = (Math.random() - 0.5) * 140;

        el.className = isPetal
          ? "cursor-trail-petal"
          : "cursor-trail-sparkle";
        el.style.left = `${x}px`;
        el.style.top = `${y}px`;
        el.style.setProperty("--drift-x", `${driftX.toFixed(1)}px`);
        el.style.setProperty("--drift-rot", `${rot.toFixed(0)}deg`);

        trailRef.current.appendChild(el);
        window.setTimeout(() => {
          el.remove();
        }, 760);
      };

      const spawnClickRipple = (x, y) => {
        if (prefersReducedMotion || !trailRef.current) return;
        const ripple = document.createElement("span");
        ripple.className = "cursor-click-ripple";
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        trailRef.current.appendChild(ripple);
        window.setTimeout(() => {
          ripple.remove();
        }, 620);
      };

      const onPointerMove = (e) => {
        const { clientX, clientY } = e;
        if (!isVisible) {
          isVisible = true;
          gsap.set([dotRef.current, ringRef.current], {
            x: clientX,
            y: clientY,
          });
          applyStateVisuals(false);
        } else {
          dotX(clientX);
          dotY(clientY);
          ringX(clientX);
          ringY(clientY);
        }

        const target = e.target;
        if (target && target.closest) {
          const nextText = Boolean(target.closest(TEXT_INPUT_SELECTOR));
          const nextHover =
            !nextText && Boolean(target.closest(INTERACTIVE_SELECTOR));

          if (nextText !== isTextInput || nextHover !== isHovering) {
            isTextInput = nextText;
            isHovering = nextHover;
            applyStateVisuals(false);
          }
        }

        if (!isTextInput) {
          spawnTrailParticle(clientX, clientY);
        }
      };

      const onMouseDown = (e) => {
        if (!isVisible || isTextInput) return;
        applyStateVisuals(true);
        spawnClickRipple(e.clientX, e.clientY);
      };

      const onMouseUp = () => {
        if (!isVisible || isTextInput) return;
        applyStateVisuals(false);
      };

      const onPointerLeave = () => {
        isVisible = false;
        isHovering = false;
        isTextInput = false;
        applyStateVisuals(false);
      };

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("mousedown", onMouseDown, { passive: true });
      window.addEventListener("mouseup", onMouseUp, { passive: true });
      document.documentElement.addEventListener("mouseleave", onPointerLeave);

      return () => {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("mousedown", onMouseDown);
        window.removeEventListener("mouseup", onMouseUp);
        document.documentElement.removeEventListener(
          "mouseleave",
          onPointerLeave
        );
      };
    }, rootRef);

    return () => {
      ctx.revert();
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Lightweight imperative container for throttled petal/sparkle trails & click ripples */}
      <div
        ref={trailRef}
        className="pointer-events-none absolute inset-0"
      />

      {/* Outer Trailing Spotlight Ring (36px) */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 h-9 w-9 rounded-full will-change-transform"
        style={{
          border: "1px solid rgba(244, 167, 185, 0.55)",
          boxShadow:
            "0 0 22px rgba(244, 167, 185, 0.24), 0 0 12px rgba(242, 201, 138, 0.18)",
        }}
      />

      {/* Inner Instant Glowing Dot (8px) */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 h-2 w-2 rounded-full bg-sakura will-change-transform"
        style={{
          boxShadow:
            "0 0 12px rgba(244, 167, 185, 0.95), 0 0 4px rgba(250, 247, 242, 0.9)",
        }}
      />
    </div>
  );
}
