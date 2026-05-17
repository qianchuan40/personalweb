import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "API",
  description: "文章导出 API，支持 DOCX / PDF / JPG 格式转换。提供在线接口文档。",
};

export default function ApiLayout({ children }: { children: React.ReactNode }) {
  return children;
}
