"use client";

import { SettingsProvider } from "@/lib/settings-context";
import MusicPlayer from "./MusicPlayer";
import ParticleCanvas from "./ParticleCanvas";
import Galaxy from "./Galaxy";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SettingsProvider>
      <Galaxy />
      <ParticleCanvas />
      {children}
      <MusicPlayer />
    </SettingsProvider>
  );
}
