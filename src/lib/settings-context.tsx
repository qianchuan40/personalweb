"use client";

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";

interface Settings {
  backgroundImage: string;       // URL or empty string for default
  backgroundBlur: number;        // 0-20 px
  accentColor: string;           // CSS color e.g. "#8b5cf6"
}

const defaults: Settings = {
  backgroundImage: "",
  backgroundBlur: 0,
  accentColor: "#8b5cf6",
};

const accentPresets = [
  { name: "紫", color: "#8b5cf6" },
  { name: "青", color: "#06b6d4" },
  { name: "蓝", color: "#3b82f6" },
  { name: "绿", color: "#10b981" },
];

function load(): Settings {
  if (typeof window === "undefined") return { ...defaults };
  try {
    const raw = localStorage.getItem("site-settings");
    return raw ? { ...defaults, ...JSON.parse(raw) } : { ...defaults };
  } catch {
    return { ...defaults };
  }
}

interface Ctx {
  settings: Settings;
  setBg: (url: string) => void;
  setBlur: (v: number) => void;
  setAccent: (color: string) => void;
  reset: () => void;
}

const SettingsContext = createContext<Ctx>({
  settings: { ...defaults },
  setBg: () => {},
  setBlur: () => {},
  setAccent: () => {},
  reset: () => {},
});

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(defaults);

  useEffect(() => {
    setSettings(load());
  }, []);

  const save = useCallback((patch: Partial<Settings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      localStorage.setItem("site-settings", JSON.stringify(next));
      return next;
    });
  }, []);

  // Apply accent color to CSS variable
  useEffect(() => {
    document.documentElement.style.setProperty("--color-accent", settings.accentColor);
    document.documentElement.style.setProperty("--color-accent-hover", settings.accentColor + "cc");
  }, [settings.accentColor]);

  const setBg = useCallback((url: string) => save({ backgroundImage: url }), [save]);
  const setBlur = useCallback((v: number) => save({ backgroundBlur: v }), [save]);
  const setAccent = useCallback((color: string) => save({ accentColor: color }), [save]);
  const reset = useCallback(() => {
    setSettings({ ...defaults });
    localStorage.removeItem("site-settings");
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, setBg, setBlur, setAccent, reset }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}

export { accentPresets };
