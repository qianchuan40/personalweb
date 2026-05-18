"use client";

import { SettingsProvider } from "@/lib/settings-context";
import MusicPlayer from "./MusicPlayer";
import ParticleCanvas from "./ParticleCanvas";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SettingsProvider>
      <ParticleCanvas />
      {children}
      <MusicPlayer />
    </SettingsProvider>
  );
}
