"use client";

import { useEffect } from "react";

const BASE_TITLE = "🌸 Your Lie in April — From Monochrome to Color ♫   •   ";
const HIDDEN_TITLE = "Spring is waiting for you... 🌸";
const SCROLL_INTERVAL_MS = 280;

export default function TabTitleMarquee() {
  useEffect(() => {
    // Split with Array.from so multi-byte emoji like 🌸 stay intact
    const chars = Array.from(BASE_TITLE);
    let offset = 0;
    let intervalId = null;

    const renderTitle = () => {
      const rotated = [...chars.slice(offset), ...chars.slice(0, offset)].join("");
      document.title = rotated;
      offset = (offset + 1) % chars.length;
    };

    const startMarquee = () => {
      if (intervalId !== null) return;
      renderTitle();
      intervalId = window.setInterval(renderTitle, SCROLL_INTERVAL_MS);
    };

    const stopMarquee = () => {
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopMarquee();
        document.title = HIDDEN_TITLE;
      } else {
        startMarquee();
      }
    };

    if (document.hidden) {
      document.title = HIDDEN_TITLE;
    } else {
      startMarquee();
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      stopMarquee();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return null;
}
