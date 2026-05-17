import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "资料库",
  description: "PDF 图书资料库，含新概念英语全四册、经管经典、文学名著。支持在线阅读和下载。",
};

export default function LibraryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
