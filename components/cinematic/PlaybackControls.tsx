"use client";

import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useAudio } from "@/hooks/useAudio";
import { cn } from "@/lib/utils";

interface PlaybackControlsProps {
  isPaused: boolean;
  canGoPrev: boolean;
  canGoNext: boolean;
  onTogglePause: () => void;
  onPrev: () => void;
  onNext: () => void;
  progress: number;
  showControls?: boolean;
}

export function PlaybackControls({
  isPaused,
  canGoPrev,
  canGoNext,
  onTogglePause,
  onPrev,
  onNext,
  progress,
  showControls = true,
}: PlaybackControlsProps) {
  const { isEnabled, isMuted, volume, toggleMute, setVolume } = useAudio();

  if (!showControls) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex flex-col items-center gap-3 px-4 pb-6">
      <div
        className="h-[2px] w-full max-w-md overflow-hidden rounded-full"
        style={{ background: "rgba(255,255,255,0.08)" }}
      >
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${progress * 100}%`, background: "#c9a962" }}
        />
      </div>

      <div
        className="pointer-events-auto flex items-center gap-1 rounded-full border px-3 py-2"
        style={{
          background: "rgba(8,8,8,0.85)",
          borderColor: "rgba(255,255,255,0.1)",
          backdropFilter: "blur(20px)",
        }}
      >
        <ControlButton
          onClick={onPrev}
          disabled={!canGoPrev}
          label="Anterior"
        >
          <ChevronLeft size={18} />
        </ControlButton>

        <ControlButton onClick={onTogglePause} label={isPaused ? "Continuar" : "Pausar"}>
          {isPaused ? <Play size={18} /> : <Pause size={18} />}
        </ControlButton>

        <ControlButton onClick={onNext} disabled={!canGoNext} label="Siguiente">
          <ChevronRight size={18} />
        </ControlButton>

        {isEnabled && (
          <>
            <div className="mx-1 h-5 w-px" style={{ background: "rgba(255,255,255,0.1)" }} />
            <ControlButton onClick={toggleMute} label={isMuted ? "Activar sonido" : "Silenciar"}>
              {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </ControlButton>
            <input
              type="range"
              min="0"
              max="100"
              value={volume * 100}
              onChange={(e) => setVolume(Number(e.target.value) / 100)}
              className="w-16 accent-[#c9a962] md:w-20"
              aria-label="Volumen"
            />
          </>
        )}
      </div>
    </div>
  );
}

function ControlButton({
  children,
  onClick,
  disabled,
  label,
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-full transition-colors",
        disabled
          ? "cursor-not-allowed opacity-30"
          : "hover:bg-white/10",
      )}
      style={{ color: "rgba(245,240,232,0.85)" }}
    >
      {children}
    </button>
  );
}
