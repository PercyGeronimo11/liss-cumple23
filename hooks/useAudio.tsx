"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Howl } from "howler";
import { AUDIO } from "@/lib/constants";
import type { AudioTrack } from "@/types/experience";

interface AudioContextValue {
  isEnabled: boolean;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  activeTrack: AudioTrack | null;
  preloadIntro: () => void;
  startIntro: () => void;
  switchToRecuerdos: () => void;
  resetAudio: () => void;
  toggleMute: () => void;
  setVolume: (volume: number) => void;
}

const AudioContext = createContext<AudioContextValue | null>(null);

function getOrCreateTrack(
  ref: React.MutableRefObject<Howl | null>,
  src: string,
  loop: boolean,
): Howl {
  if (ref.current) return ref.current;

  ref.current = new Howl({
    src: [src],
    loop,
    volume: AUDIO.defaultVolume,
    html5: true,
    preload: true,
    onloaderror: (_id, error) => {
      console.warn(`No se pudo cargar el audio: ${src}`, error);
    },
  });

  return ref.current;
}

function fadeOutTrack(howl: Howl, onComplete?: () => void) {
  if (!howl.playing()) {
    onComplete?.();
    return;
  }

  const current = (howl.volume() as number) || AUDIO.defaultVolume;
  howl.fade(current, 0, AUDIO.fadeDuration);
  window.setTimeout(() => {
    howl.pause();
    howl.volume(0);
    onComplete?.();
  }, AUDIO.fadeDuration + 50);
}

export function AudioProvider({ children }: { children: ReactNode }) {
  const introRef = useRef<Howl | null>(null);
  const recuerdosRef = useRef<Howl | null>(null);
  const activeTrackRef = useRef<AudioTrack | null>(null);
  const volumeRef = useRef<number>(AUDIO.defaultVolume);

  const [isEnabled, setIsEnabled] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState<number>(AUDIO.defaultVolume);
  const [activeTrack, setActiveTrack] = useState<AudioTrack | null>(null);

  const preloadIntro = useCallback(() => {
    const howl = getOrCreateTrack(introRef, AUDIO.introSrc, true);
    if (howl.state() === "unloaded") {
      howl.load();
    }
  }, []);

  const getActiveHowl = useCallback(() => {
    if (activeTrackRef.current === "recuerdos") return recuerdosRef.current;
    return introRef.current;
  }, []);

  const startIntro = useCallback(() => {
    const howl = getOrCreateTrack(introRef, AUDIO.introSrc, true);
    activeTrackRef.current = "intro";
    setActiveTrack("intro");
    setIsEnabled(true);
    howl.mute(isMuted);
    howl.volume(volumeRef.current);

    // Reproducir de inmediato dentro del clic del usuario
    const soundId = howl.play();
    if (soundId) {
      setIsPlaying(true);
      return;
    }

    howl.once("load", () => {
      howl.volume(volumeRef.current);
      howl.play();
      setIsPlaying(true);
    });

    if (howl.state() === "unloaded") {
      howl.load();
    }
  }, [isMuted]);

  const switchToRecuerdos = useCallback(() => {
    const recuerdos = getOrCreateTrack(recuerdosRef, AUDIO.recuerdosSrc, true);
    const intro = introRef.current;

    const playRecuerdos = () => {
      activeTrackRef.current = "recuerdos";
      setActiveTrack("recuerdos");
      recuerdos.mute(isMuted);
      recuerdos.volume(volumeRef.current);
      recuerdos.play();
      setIsPlaying(true);
    };

    if (intro?.playing()) {
      fadeOutTrack(intro, playRecuerdos);
    } else {
      playRecuerdos();
    }
  }, [isMuted]);

  const resetAudio = useCallback(() => {
    introRef.current?.stop();
    recuerdosRef.current?.stop();
    introRef.current?.unload();
    recuerdosRef.current?.unload();
    introRef.current = null;
    recuerdosRef.current = null;
    activeTrackRef.current = null;
    setActiveTrack(null);
    setIsEnabled(false);
    setIsPlaying(false);
    preloadIntro();
  }, [preloadIntro]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      introRef.current?.mute(next);
      recuerdosRef.current?.mute(next);
      return next;
    });
  }, []);

  const setVolume = useCallback(
    (nextVolume: number) => {
      const clamped = Math.max(0, Math.min(1, nextVolume));
      volumeRef.current = clamped;
      setVolumeState(clamped);
      getActiveHowl()?.volume(clamped);
    },
    [getActiveHowl],
  );

  useEffect(() => {
    preloadIntro();
  }, [preloadIntro]);

  const value = useMemo(
    () => ({
      isEnabled,
      isPlaying,
      isMuted,
      volume,
      activeTrack,
      preloadIntro,
      startIntro,
      switchToRecuerdos,
      resetAudio,
      toggleMute,
      setVolume,
    }),
    [
      isEnabled,
      isPlaying,
      isMuted,
      volume,
      activeTrack,
      preloadIntro,
      startIntro,
      switchToRecuerdos,
      resetAudio,
      toggleMute,
      setVolume,
    ],
  );

  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>;
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error("useAudio must be used within AudioProvider");
  }
  return context;
}
