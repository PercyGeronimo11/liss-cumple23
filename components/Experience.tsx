"use client";

import { useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { CoverScreen } from "@/components/sections/CoverScreen";
import { BootTerminal } from "@/components/common/BootTerminal";
import { CinematicPlayer } from "@/components/cinematic/CinematicPlayer";
import { useExperience } from "@/hooks/useExperience";
import { useAudio } from "@/hooks/useAudio";
import { ACT1_SCENES } from "@/lib/scenes";

const BirthdayFinale = dynamic(
  () => import("@/components/effects/BirthdayFinale").then((m) => m.BirthdayFinale),
  { ssr: false },
);

export function BirthdayExperience() {
  const { phase, goToFinale } = useExperience();
  const { switchToRecuerdos } = useAudio();

  const handleAct1Complete = useCallback(() => {
    switchToRecuerdos();
    goToFinale();
  }, [switchToRecuerdos, goToFinale]);

  return (
    <main
      className="relative h-screen w-screen overflow-hidden"
      style={{ backgroundColor: "#080808" }}
    >
      <AnimatePresence mode="wait">
        {phase === "cover" && <CoverScreen key="cover" />}
        {phase === "boot" && <BootTerminal key="boot" />}
      </AnimatePresence>

      {phase === "act1" && (
        <CinematicPlayer scenes={ACT1_SCENES} onGateComplete={handleAct1Complete} />
      )}

      {phase === "finale" && <BirthdayFinale />}
    </main>
  );
}
