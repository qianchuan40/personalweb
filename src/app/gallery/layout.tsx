import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "照片墙",
  description: "个人照片展示 — 记录生活的瞬间",
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
