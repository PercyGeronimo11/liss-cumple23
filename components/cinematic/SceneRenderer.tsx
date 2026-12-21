"use client";

import { JourneySceneView } from "@/components/cinematic/JourneySceneView";
import { GateSceneView } from "@/components/cinematic/GateSceneView";
import type { Scene } from "@/types/experience";

interface SceneRendererProps {
  scene: Scene;
  onGateContinue: () => void;
}

export function SceneRenderer({ scene, onGateContinue }: SceneRendererProps) {
  switch (scene.type) {
    case "journey":
      return <JourneySceneView scene={scene} />;
    case "gate":
      return <GateSceneView scene={scene} onContinue={onGateContinue} />;
    default:
      return null;
  }
}
