"use client";

import { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PetalConfetti({ burstKey = 0 }) {
  const ambientPetals = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => ({
        id: `ambient-${i}`,
        left: `${(i * 5.7) % 100}%`,
        delay: `${(i * 1.1) % 12}s`,
        duration: `${13 + (i % 6) * 2.2}s`,
        size: 12 + (i % 4) * 4,
        color: i % 3 === 0 ? "#F4A7B9" : i % 3 === 1 ? "#E86F8C" : "#F2C98A",
      })),
    []
  );

  const burstPetals = useMemo(() => {
    if (burstKey === 0) return [];
    return Array.from({ length: 16 }).map((_, i) => ({
      id: `burst-${burstKey}-${i}`,
      x: (i - 8) * 32 + (i % 2 === 0 ? 14 : -14),
      y: -60 - (i % 5) * 45,
      rotate: (i % 2 === 0 ? 1 : -1) * (120 + i * 18),
      color: i % 2 === 0 ? "#F4A7B9" : "#E86F8C",
    }));
  }, [burstKey]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {/* Gentle continuous CSS drifting petals */}
      {ambientPetals.map((petal) => (
        <svg
          key={petal.id}
          viewBox="0 0 24 24"
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size,
            "--petal-delay": petal.delay,
            "--petal-duration": petal.duration,
          }}
          className="animate-petal-drift absolute -top-10 opacity-0"
        >
          <path
            d="M12 2C9 7 4 11 6 17C8 21 10 21 12 19C14 21 16 21 18 17C20 11 15 7 12 2Z"
            fill={petal.color}
            fillOpacity="0.58"
          />
        </svg>
      ))}

      {/* Celebratory burst when letter unfolds or a Spring Note is pinned */}
      <AnimatePresence>
        {burstPetals.map((p) => (
          <motion.svg
            key={p.id}
            viewBox="0 0 24 24"
            initial={{ x: "50vw", y: "45vh", opacity: 0.95, scale: 0.6, rotate: 0 }}
            animate={{
              x: `calc(50vw + ${p.x}px)`,
              y: `calc(45vh + ${p.y}px)`,
              opacity: 0,
              scale: 1.15,
              rotate: p.rotate,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute h-5 w-5"
          >
            <path
              d="M12 2C9 7 4 11 6 17C8 21 10 21 12 19C14 21 16 21 18 17C20 11 15 7 12 2Z"
              fill={p.color}
            />
          </motion.svg>
        ))}
      </AnimatePresence>
    </div>
  );
}
