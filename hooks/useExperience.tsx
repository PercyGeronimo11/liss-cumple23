"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ExperiencePhase } from "@/types/experience";

interface ExperienceContextValue {
  phase: ExperiencePhase;
  setPhase: (phase: ExperiencePhase) => void;
  startExperience: () => void;
  goToTransition: () => void;
  startAct2: () => void;
  goToFinale: () => void;
  returnToCover: () => void;
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<ExperiencePhase>("cover");

  const startExperience = useCallback(() => {
    setPhase("boot");
  }, []);

  const goToTransition = useCallback(() => {
    setPhase("transition");
  }, []);

  const startAct2 = useCallback(() => {
    setPhase("act2");
  }, []);

  const goToFinale = useCallback(() => {
    setPhase("finale");
  }, []);

  const returnToCover = useCallback(() => {
    setPhase("cover");
  }, []);

  const value = useMemo(
    () => ({
      phase,
      setPhase,
      startExperience,
      goToTransition,
      startAct2,
      goToFinale,
      returnToCover,
    }),
    [phase, startExperience, goToTransition, startAct2, goToFinale, returnToCover],
  );

  return (
    <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>
  );
}

export function useExperience() {
  const context = useContext(ExperienceContext);
  if (!context) {
    throw new Error("useExperience must be used within ExperienceProvider");
  }
  return context;
}
