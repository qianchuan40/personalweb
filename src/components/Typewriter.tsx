"use client";

import { useState, useEffect, useRef } from "react";

const lines = [
  'const developer = {',
  '  name: "QianChuan",',
  '  stack: ["React", "Node.js", "Python", "ESP32"],',
  '  passion: "IoT × Web",',
  '  status: "building",',
  '};',
];

const TYPING_SPEED = 40;
const LINE_DELAY = 200;

export default function Typewriter() {
  const [displayed, setDisplayed] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [done, setDone] = useState(false);
  const containerRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    if (currentLine >= lines.length) {
      setDone(true);
      return;
    }

    if (currentChar >= lines[currentLine].length) {
      const timer = setTimeout(() => {
        setCurrentLine((l) => l + 1);
        setCurrentChar(0);
      }, LINE_DELAY);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setDisplayed((prev) => {
        const next = [...prev];
        if (next.length <= currentLine) {
          next.push("");
        }
        next[currentLine] = lines[currentLine].slice(0, currentChar + 1);
        return next;
      });
      setCurrentChar((c) => c + 1);
    }, TYPING_SPEED);

    return () => clearTimeout(timer);
  }, [currentLine, currentChar]);

  return (
    <div className="relative">
      <pre
        ref={containerRef}
        className="text-sm sm:text-base font-mono leading-relaxed text-muted select-none"
      >
        {displayed.map((line, i) => (
          <div key={i}>
            <span className="text-muted/50">{line.slice(0, line.match(/^\s*/)?.[0].length)}</span>
            <TokenizedLine text={line.trimStart()} indent={line.match(/^\s*/)?.[0].length || 0} />
          </div>
        ))}
        {!done && (
          <span className="inline-block w-2 h-4 bg-accent ml-0.5 animate-pulse align-middle" />
        )}
      </pre>
    </div>
  );
}

function TokenizedLine({ text, indent }: { text: string; indent: number }) {
  return (
    <span>
      {text.split(/(\"[^\"]*\")/g).map((part, i) => {
        if (part.startsWith('"')) {
          return (
            <span key={i} className="text-accent dark:text-accent">
              {part}
            </span>
          );
        }
        if (part === "const" || part === "let" || part === "var") {
          return (
            <span key={i} className="text-foreground/80">
              {part}
            </span>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </span>
  );
}
