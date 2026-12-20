"use client";

import { AnimatePresence, motion } from "framer-motion";
import { SceneRenderer } from "@/components/cinematic/SceneRenderer";
import { PlaybackControls } from "@/components/cinematic/PlaybackControls";
import { useCinematicPlayer } from "@/hooks/useCinematicPlayer";
import type { Scene } from "@/types/experience";

interface CinematicPlayerProps {
  scenes: Scene[];
  onGateComplete: () => void;
}

export function CinematicPlayer({ scenes, onGateComplete }: CinematicPlayerProps) {
  const player = useCinematicPlayer({
    scenes,
    onGateComplete,
  });

  const {
    currentScene,
    direction,
    isPaused,
    isGate,
    canGoPrev,
    canGoNext,
    goNext,
    goPrev,
    togglePause,
    handleGateContinue,
    progress,
  } = player;

  if (!currentScene) return null;

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? "100%" : "-100%", opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? "-100%" : "100%", opacity: 0 }),
  };

  return (
    <div className="fixed inset-0 overflow-hidden" style={{ backgroundColor: "#080808" }}>
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentScene.id}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <SceneRenderer
            scene={currentScene}
            isActive
            isPaused={isPaused}
            onGateContinue={handleGateContinue}
            onVideoComplete={goNext}
          />
        </motion.div>
      </AnimatePresence>

      <PlaybackControls
        isPaused={isPaused}
        canGoPrev={canGoPrev}
        canGoNext={canGoNext && !isGate}
        onTogglePause={togglePause}
        onPrev={goPrev}
        onNext={goNext}
        progress={progress}
        showControls={!isGate}
      />
    </div>
  );
}
