"use client";

import { useCallback, useEffect, useRef } from "react";
import type { VideoScene } from "@/types/experience";

interface VideoSceneViewProps {
  scene: VideoScene;
  isActive: boolean;
  isPaused: boolean;
  onComplete: () => void;
}

export function VideoSceneView({
  scene,
  isActive,
  isPaused,
  onComplete,
}: VideoSceneViewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const completedRef = useRef(false);

  const complete = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    videoRef.current?.pause();
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (!isActive) {
      completedRef.current = false;
      return;
    }

    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    video.muted = true;
    completedRef.current = false;
    video.play().catch(() => undefined);
  }, [isActive]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isActive || completedRef.current) return;

    if (isPaused) {
      video.pause();
    } else {
      video.play().catch(() => undefined);
    }
  }, [isPaused, isActive]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (video && video.currentTime >= scene.maxDuration) {
      complete();
    }
  };

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#080808" }}
    >
      <div className="relative z-10 w-full max-w-4xl px-6">
        <p
          className="mb-4 text-xs tracking-[0.35em] uppercase"
          style={{ color: "rgba(201,169,98,0.7)" }}
        >
          Mayo - 2026 · Fiesta de las Cruces
        </p>

        <p className="text-sm text-white/70 md:text-base leading-relaxed">
          Entre la banda, bailess y más bailess...
          <br />
          y una pequeña carrera para alcanzar el bus de retorno,
          <br />
          nació uno de esos recuerdos tan bonitos que todavía me hace sonreír mucho .
        </p>
        <div className="overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
          <video
            ref={videoRef}
            className="aspect-video w-full object-cover"
            playsInline
            muted
            preload="auto"
            onTimeUpdate={handleTimeUpdate}
            onEnded={complete}
          >
            <source src={scene.src} type="video/mp4" />
          </video>
        </div>
      </div>
    </div>
  );
}
