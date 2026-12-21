export type ExperiencePhase = "cover" | "boot" | "act1" | "finale";

export type SceneType = "journey" | "gate";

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

export interface GateScene extends BaseScene {
  type: "gate";
  title: string;
  subtitle?: string;
  buttonLabel: string;
  image?: string;
}

export type Scene = JourneyScene | GateScene;

export type AudioTrack = "intro" | "recuerdos";
