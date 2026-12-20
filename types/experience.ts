export type ExperiencePhase =
  | "cover"
  | "boot"
  | "act1"
  | "transition"
  | "act2"
  | "finale";

export type SceneType =
  | "journey"
  | "photo"
  | "video"
  | "gate";

export type JourneyTheme = "travel" | "roses" | "sky" | "cake" | "quote";

export interface BaseScene {
  id: string;
  duration: number;
  type: SceneType;
}

export interface JourneyScene extends BaseScene {
  type: "journey";
  theme: JourneyTheme;
  label: string;
  title: string;
  description: string;
  quote?: string;
  image?: string;
  imagePosition?: string;
}

export interface PhotoScene extends BaseScene {
  type: "photo";
  src: string;
  alt: string;
  title: string;
  caption: string;
}

export interface VideoScene extends BaseScene {
  type: "video";
  src: string;
  maxDuration: number;
}

export interface GateScene extends BaseScene {
  type: "gate";
  title: string;
  subtitle?: string;
  buttonLabel: string;
  image?: string;
}

export type Scene = JourneyScene | PhotoScene | VideoScene | GateScene;

export interface MemoryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: "recuerdos" | "nosotros";
}

export type AudioTrack = "intro" | "recuerdos";
