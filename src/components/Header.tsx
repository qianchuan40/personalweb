"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useEffect, useState } from "react";
import gsap from "gsap";

const links = [
  { href: "/", label: "首页" },
  { href: "/about", label: "关于" },
  { href: "/projects", label: "项目" },
  { href: "/library", label: "资料库" },
  { href: "/gallery", label: "照片墙" },
  { href: "/api", label: "API" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuUlRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!menuRef.current || !menuUlRef.current) return;
    const targetHeight = open ? menuUlRef.current.scrollHeight : 0;
    gsap.to(menuRef.current, {
      height: targetHeight,
      opacity: open ? 1 : 0,
      duration: 0.3,
      ease: "power3.out",
    });
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/40">
      <nav className="mx-auto max-w-5xl flex items-center justify-between px-4 sm:px-6 h-14">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-foreground hover:text-accent transition-colors"
        >
          QianChuan
        </Link>

        {/* Desktop nav */}
        <ul className="hidden sm:flex items-center gap-1">
          {links.map(({ href, label }) => {
            const active =
              pathname === href ||
              (href !== "/" && pathname.startsWith(href));
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`relative px-3 py-1.5 text-sm transition-colors ${
                    active
                      ? "text-foreground"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {label}
                  {active && (
                    <span className="absolute inset-x-3 bottom-0 h-px bg-accent" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="sm:hidden p-2 -mr-2 text-muted hover:text-foreground transition-colors"
          aria-label="菜单"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            {open ? (
              <path d="M5 5l10 10M15 5L5 15" />
            ) : (
              <path d="M3 5h14M3 10h14M3 15h14" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        ref={menuRef}
        className="sm:hidden overflow-hidden border-t border-border/30 bg-background"
        style={{ height: 0, opacity: 0 }}
      >
        <ul ref={menuUlRef} className="flex flex-col px-4 py-3 gap-1">
          {links.map(({ href, label }) => {
            const active =
              pathname === href ||
              (href !== "/" && pathname.startsWith(href));
            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                    active
                      ? "text-accent bg-accent-light font-medium"
                      : "text-muted hover:text-foreground hover:bg-muted-light"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
