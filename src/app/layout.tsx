import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import PillNav from "@/components/PillNav";
import Footer from "@/components/Footer";
import AuroraBackground from "@/components/AuroraBackground";
import Providers from "@/components/Providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "QianChuan — 个人网站",
    template: "%s | QianChuan",
  },
  description: "全栈开发者 · 作品集 · 博客 · 知识库",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col relative pb-16">
        <Providers>
          <AuroraBackground />
          <PillNav
            items={[
              { label: 'Home', href: '/' },
              { label: 'About', href: '/about' },
              { label: 'Projects', href: '/projects' },
              { label: 'Library', href: '/library' },
              { label: 'Gallery', href: '/gallery' },
              { label: 'API', href: '/api' },
            ]}
          />
          <main className="flex-1 relative">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
