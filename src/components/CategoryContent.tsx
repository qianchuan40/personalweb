"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/animations";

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
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={stagger()}
      className="px-4 sm:px-6 pt-16 sm:pt-20 pb-16 sm:pb-20 mx-auto max-w-3xl"
    >
      <motion.div variants={fadeUp}>
        <Link
          href="/library"
          className="text-sm text-muted hover:text-accent transition-colors"
        >
          &larr; 返回资料库
        </Link>
      </motion.div>
      <motion.h1
        variants={fadeUp}
        className="mt-4 text-3xl font-bold tracking-tight"
      >
        {title}
      </motion.h1>

      <ul className="mt-8 divide-y divide-border/40">
        {books.map((book) => (
          <motion.li
            key={book.name}
            variants={fadeUp}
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
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
