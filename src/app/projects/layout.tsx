import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "项目",
  description: "meteo 校园气象监控、shareKexin 企业门户、order-system 智能点餐 — 从硬件到全栈。",
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
