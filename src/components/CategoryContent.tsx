"use client";

import Link from "next/link";
import { useRef, useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface Book {
  name: string;
  size: string;
  file?: string;
}

export default function CategoryContent({
  title,
  books,
}: {
  title: string;
  books: Book[];
}) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const els = sectionRef.current!.children;
      gsap.fromTo(
        els,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.06,
          ease: "power3.out",
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="px-4 sm:px-6 pt-16 sm:pt-20 pb-16 sm:pb-20 mx-auto max-w-3xl"
    >
      <div>
        <Link
          href="/library"
          className="text-sm text-muted hover:text-accent transition-colors"
        >
          &larr; 返回资料库
        </Link>
      </div>
      <h1 className="mt-4 text-3xl font-bold tracking-tight">{title}</h1>

      <ul className="mt-8 divide-y divide-border/40">
        {books.map((book) => (
          <li
            key={book.name}
            className="flex items-center justify-between py-4 gap-4"
          >
            <span className="font-medium truncate">{book.name}</span>
            <span className="flex items-center gap-2 text-sm shrink-0">
              <span className="text-muted hidden sm:inline">{book.size}</span>
              {book.file && (
                <>
                  <Link
                    href={`/read/${encodeURIComponent(book.file.replace("/books/", ""))}`}
                    className="px-3 py-1.5 rounded-lg bg-accent-light text-accent text-sm font-medium hover:bg-accent/10 transition-colors"
                  >
                    阅读
                  </Link>
                  <a
                    href={book.file}
                    download
                    className="px-3 py-1.5 rounded-lg bg-muted-light text-foreground/70 text-sm font-medium hover:bg-border/40 transition-colors"
                  >
                    下载
                  </a>
                </>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
