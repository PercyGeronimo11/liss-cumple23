"use client";

import Confetti from "react-confetti";
import { useWindowSize } from "@/hooks/useWindowSize";

interface ConfettiEffectProps {
  active?: boolean;
}

export function ConfettiEffect({ active = false }: ConfettiEffectProps) {
  const { width, height } = useWindowSize();

  if (!active || width === 0) return null;

  return (
    <Confetti
      width={width}
      height={height}
      recycle
      numberOfPieces={120}
      gravity={0.06}
      colors={["#C9A962", "#F5F0E8", "#E8D5D5", "#FAFAFA"]}
      style={{ position: "fixed", top: 0, left: 0, zIndex: 100, pointerEvents: "none" }}
    />
  );
}
