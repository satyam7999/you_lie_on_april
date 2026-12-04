"use client";

import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { audioEngine } from "@/lib/audioEngine";

const AmbienceContext = createContext({
  isPlaying: false,
  toggleAmbience: () => {},
  stopAll: () => {},
});

export function AmbienceProvider({ children }) {
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleAmbience = useCallback(() => {
    setIsPlaying((prev) => {
      const next = !prev;
      if (next) {
        audioEngine.startAmbience();
      } else {
        audioEngine.stopAmbience();
      }
      return next;
    });
  }, []);

  const stopAll = useCallback(() => {
    audioEngine.stopAmbience();
    audioEngine.stopPiece();
    setIsPlaying(false);
  }, []);

  useEffect(() => {
    return () => {
      audioEngine.stopAmbience();
      audioEngine.stopPiece();
    };
  }, []);

  return (
    <AmbienceContext.Provider value={{ isPlaying, toggleAmbience, stopAll }}>
      {children}
    </AmbienceContext.Provider>
  );
}

export function useAmbience() {
  return useContext(AmbienceContext);
}
