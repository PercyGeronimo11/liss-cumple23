"use client";

import { ExperienceProvider } from "@/hooks/useExperience";
import { AudioProvider } from "@/hooks/useAudio";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ExperienceProvider>
      <AudioProvider>{children}</AudioProvider>
    </ExperienceProvider>
  );
}
