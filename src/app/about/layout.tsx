import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "关于",
  description: "计算机专业在读，全栈方向。技术覆盖前端、后端和硬件，热衷物联网 × Web 交叉领域。",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
