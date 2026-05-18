"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import type { LyricLine } from "@/lib/music-data";

interface Props {
  audioEl: HTMLAudioElement | null;
  lines: string[];          // raw lyric lines without timestamps
  onDone: (result: LyricLine[]) => void;
  onCancel: () => void;
}

export default function LyricsTimer({ audioEl, lines, onDone, onCancel }: Props) {
  const [currentIdx, setCurrentIdx] = useState(-1); // -1 = not started
  const [times, setTimes] = useState<number[]>([]);
  const [started, setStarted] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  const record = useCallback(() => {
    if (!audioEl) return;
    const t = audioEl.currentTime;
    const idx = times.length;
    setTimes((prev) => [...prev, t]);
    setCurrentIdx(idx + 1);
    if (idx + 1 >= lines.length) {
      // All done
      const result: LyricLine[] = lines.map((text, i) => ({
        time: i < times.length ? times[i] : t,
        text,
      }));
      onDone(result);
    }
  }, [audioEl, times, lines, onDone]);

  // Keyboard listener
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        if (!started) {
          // Start playback on first space
          audioEl?.play().catch(() => {});
          setStarted(true);
          setCurrentIdx(0);
          record();
        } else {
          record();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [record, started, audioEl]);

  const start = () => {
    audioEl?.play().catch(() => {});
    setStarted(true);
    setCurrentIdx(0);
    record();
  };

  const formatLRC = (): string => {
    return lines
      .map((text, i) => {
        const t = i < times.length ? times[i] : 0;
        const min = Math.floor(t / 60);
        const sec = (t % 60).toFixed(2);
        return `[${min.toString().padStart(2, "0")}:${sec.padStart(5, "0")}]${text}`;
      })
      .join("\n");
  };

  const allDone = times.length >= lines.length && started;

  return (
    <div className="h-full flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between px-2 py-1 shrink-0">
        <span className="text-xs text-muted">
          {allDone
            ? "录制完成！"
            : started
            ? `点击/空格记录: ${currentIdx + 1}/${lines.length}`
            : "按空格键或点击按钮开始"}
        </span>
        <button onClick={onCancel} className="text-xs text-muted hover:text-foreground">
          取消
        </button>
      </div>

      {/* Lyrics lines */}
      <div className="flex-1 overflow-y-auto px-2">
        <div className="flex flex-col gap-2 py-2">
          {lines.map((line, i) => (
            <p
              key={i}
              className={`text-sm px-2 py-1 rounded transition-colors ${
                i === currentIdx && !allDone
                  ? "text-accent bg-accent-light font-medium scale-105"
                  : i < times.length
                  ? "text-foreground/70"
                  : "text-muted/40"
              }`}
            >
              {i < times.length && (
                <span className="text-xs text-accent mr-1.5 font-mono">
                  {formatSingle(times[i])}
                </span>
              )}
              {line}
            </p>
          ))}
        </div>
      </div>

      {/* Bottom action */}
      <div className="shrink-0 px-2 py-2 border-t border-border/20">
        {!started ? (
          <button
            onClick={start}
            className="w-full py-2 rounded-lg bg-accent text-white text-sm font-medium"
          >
            点击开始录制
          </button>
        ) : allDone ? (
          <>
            <div className="bg-black/40 rounded-lg p-2 mb-2 max-h-32 overflow-y-auto">
              <pre className="text-xs text-muted font-mono whitespace-pre-wrap select-all">
                {formatLRC()}
              </pre>
            </div>
            <p className="text-xs text-muted mb-2">
              复制上方 LRC 内容，粘贴到 src/lib/music-data.ts 对应歌曲的 parseLRC() 中
            </p>
          </>
        ) : (
          <button
            ref={btnRef}
            onClick={record}
            className="w-full py-2 rounded-lg bg-accent text-white text-sm font-medium"
          >
            下一句 (空格键)
          </button>
        )}
      </div>
    </div>
  );
}

function formatSingle(t: number): string {
  const m = Math.floor(t / 60);
  const s = (t % 60).toFixed(1);
  return `${m}:${s.padStart(4, "0")}`;
}
