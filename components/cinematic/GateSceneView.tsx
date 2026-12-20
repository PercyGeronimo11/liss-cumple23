"use client";

import { Button } from "@/components/ui/button";
import type { GateScene } from "@/types/experience";

interface GateSceneViewProps {
  scene: GateScene;
  onContinue: () => void;
}

export function GateSceneView({ scene, onContinue }: GateSceneViewProps) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden px-6"
      style={{ backgroundColor: "#080808" }}
    >
      {scene.image && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${scene.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center 20%",
          }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-gold/5 via-transparent to-pastel-pink/5" />
      <div className="absolute inset-0" style={{ background: "rgba(8,8,8,0.72)" }} />

      <div className="relative z-10 mx-auto max-w-2xl pb-8 text-center">
        <h2
          className="heading-display mb-4 text-3xl md:text-5xl"
          style={{ color: "#f5f0e8" }}
        >
          {scene.title}
        </h2>
        {scene.subtitle && (
          <p
            className="mb-10 text-base md:mb-12 md:text-lg"
            style={{ color: "rgba(245,240,232,0.5)" }}
          >
            {scene.subtitle}
          </p>
        )}
        <Button variant="gold" size="lg" onClick={onContinue}>
          {scene.buttonLabel}
        </Button>
      </div>
    </div>
  );
}
