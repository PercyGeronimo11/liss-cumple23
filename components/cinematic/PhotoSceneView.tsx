"use client";

import { useState } from "react";
import Image from "next/image";
import type { PhotoScene } from "@/types/experience";

export function PhotoSceneView({ scene }: { scene: PhotoScene }) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#080808" }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60" />

      <div className="relative z-10 flex h-full w-full max-w-5xl flex-col items-center justify-center px-6 pt-10 pb-32 md:px-12 md:pb-36">
        <div className="relative mb-6 h-[48vh] max-h-[440px] w-full max-w-sm overflow-hidden rounded-xl shadow-2xl md:max-w-md">
          {!hasError ? (
            <Image
              src={scene.src}
              alt={scene.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 90vw, 420px"
              priority
              onError={() => setHasError(true)}
            />
          ) : (
            <div
              className="flex h-full items-center justify-center"
              style={{ background: "linear-gradient(135deg, #e8d5d5 0%, #c9a962 100%)" }}
            >
              <span style={{ color: "#555" }}>{scene.title}</span>
            </div>
          )}
        </div>

        <div className="text-center">
          <h2
            className="heading-display mb-2 text-2xl md:text-4xl"
            style={{ color: "#f5f0e8" }}
          >
            {scene.title}
          </h2>
          <p className="text-sm md:text-base" style={{ color: "rgba(245,240,232,0.6)" }}>
            {scene.caption}
          </p>
        </div>
      </div>
    </div>
  );
}
