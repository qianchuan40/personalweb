import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "设置",
  description: "个性化设置 — 背景、主题色",
};

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
