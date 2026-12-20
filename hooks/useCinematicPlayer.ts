"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Scene } from "@/types/experience";

interface UseCinematicPlayerOptions {
  scenes: Scene[];
  onGateComplete?: () => void;
  isPausedExternally?: boolean;
}

export function useCinematicPlayer({
  scenes,
  onGateComplete,
  isPausedExternally = false,
}: UseCinematicPlayerOptions) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const remainingRef = useRef(0);
  const startedAtRef = useRef<number | null>(null);
  const sceneIndexRef = useRef(-1);

  const currentScene = scenes[currentIndex];
  const isGate = currentScene?.type === "gate";
  const isVideo = currentScene?.type === "video";
  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < scenes.length - 1 && !isGate;

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const goToIndex = useCallback(
    (index: number, dir: 1 | -1) => {
      if (index < 0 || index >= scenes.length) return;
      clearTimer();
      setDirection(dir);
      setCurrentIndex(index);
    },
    [scenes.length, clearTimer],
  );

  const goNext = useCallback(() => {
    if (!canGoNext) return;
    goToIndex(currentIndex + 1, 1);
  }, [canGoNext, currentIndex, goToIndex]);

  const goPrev = useCallback(() => {
    if (!canGoPrev) return;
    goToIndex(currentIndex - 1, -1);
  }, [canGoPrev, currentIndex, goToIndex]);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  const handleGateContinue = useCallback(() => {
    onGateComplete?.();
  }, [onGateComplete]);

  const effectivePaused = isPaused || isPausedExternally;

  useEffect(() => {
    clearTimer();

    if (sceneIndexRef.current !== currentIndex) {
      sceneIndexRef.current = currentIndex;
      remainingRef.current = currentScene?.duration ?? 0;
      startedAtRef.current = null;
    } else if (startedAtRef.current !== null) {
      const elapsed = Date.now() - startedAtRef.current;
      remainingRef.current = Math.max(0, remainingRef.current - elapsed);
      startedAtRef.current = null;
    }

    if (!currentScene || effectivePaused || isGate || isVideo) return;
    if (currentScene.duration <= 0) return;

    startedAtRef.current = Date.now();
    timerRef.current = setTimeout(() => {
      startedAtRef.current = null;
      if (currentIndex < scenes.length - 1) {
        goToIndex(currentIndex + 1, 1);
      }
    }, remainingRef.current);

    return clearTimer;
  }, [
    currentScene,
    currentIndex,
    effectivePaused,
    isGate,
    isVideo,
    scenes.length,
    goToIndex,
    clearTimer,
  ]);

  useEffect(() => {
    return clearTimer;
  }, [clearTimer]);

  return {
    currentScene,
    currentIndex,
    totalScenes: scenes.length,
    direction,
    isPaused: effectivePaused,
    isGate,
    isVideo,
    canGoPrev,
    canGoNext,
    goNext,
    goPrev,
    togglePause,
    handleGateContinue,
    progress: (currentIndex + 1) / scenes.length,
  };
}
