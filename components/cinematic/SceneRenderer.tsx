"use client";

import { JourneySceneView } from "@/components/cinematic/JourneySceneView";
import { PhotoSceneView } from "@/components/cinematic/PhotoSceneView";
import { VideoSceneView } from "@/components/cinematic/VideoSceneView";
import { GateSceneView } from "@/components/cinematic/GateSceneView";
import type { Scene } from "@/types/experience";

interface SceneRendererProps {
  scene: Scene;
  isActive: boolean;
  isPaused: boolean;
  onGateContinue: () => void;
  onVideoComplete: () => void;
}

export function SceneRenderer({
  scene,
  isActive,
  isPaused,
  onGateContinue,
  onVideoComplete,
}: SceneRendererProps) {
  switch (scene.type) {
    case "journey":
      return <JourneySceneView scene={scene} />;
    case "photo":
      return <PhotoSceneView scene={scene} />;
    case "video":
      return (
        <VideoSceneView
          scene={scene}
          isActive={isActive}
          isPaused={isPaused}
          onComplete={onVideoComplete}
        />
      );
    case "gate":
      return <GateSceneView scene={scene} onContinue={onGateContinue} />;
    default:
      return null;
  }
}
