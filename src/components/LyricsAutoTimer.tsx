"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import type { LyricLine } from "@/lib/music-data";

interface Props {
  audioUrl: string;
  lines: string[];
  onDone: (result: LyricLine[]) => void;
  onCancel: () => void;
}

// Onset detection: find rapid energy increases from startTime onwards
async function detectOnsets(
  audioUrl: string,
  startTime: number,
  count: number
): Promise<number[]> {
  const res = await fetch(audioUrl);
  const buf = await res.arrayBuffer();
  const ctx = new OfflineAudioContext(1, 1, 44100);
  const audio = await ctx.decodeAudioData(buf);
  const samples = audio.getChannelData(0);
  const sr = audio.sampleRate;

  // Pre-emphasis (high-pass) to highlight transients
  const emph: number[] = new Array(samples.length);
  emph[0] = samples[0];
  for (let i = 1; i < samples.length; i++) {
    emph[i] = samples[i] - 0.94 * samples[i - 1];
  }

  // Short-time energy with 25ms windows, 10ms hop
  const winSamples = Math.floor(sr * 0.025);
  const hopSamples = Math.floor(sr * 0.01);
  const dt = 0.01;
  const energies: number[] = [];

  for (let i = 0; i < emph.length - winSamples; i += hopSamples) {
    let sum = 0;
    for (let j = i; j < i + winSamples; j++) sum += emph[j] ** 2;
    energies.push(Math.sqrt(sum / winSamples));
  }

  // Smooth with 150ms
  const smoothLen = Math.floor(0.15 / dt);
  const smoothed: number[] = [];
  for (let i = 0; i < energies.length; i++) {
    let s = 0, c = 0;
    for (let j = Math.max(0, i - smoothLen); j <= Math.min(energies.length - 1, i + smoothLen); j++) {
      s += energies[j]; c++;
    }
    smoothed.push(s / c);
  }

  // Compute onset function: positive energy difference
  const startIdx = Math.floor(startTime / dt);
  const onsetFn: { idx: number; time: number; strength: number }[] = [];
  for (let i = startIdx + 10; i < smoothed.length - 10; i++) {
    const diff = smoothed[i] - smoothed[i - 3];
    if (diff > 0.0001) {
      // Check local maximum in ±80ms
      const search = Math.floor(0.08 / dt);
      let isMax = true;
      for (let j = i - search; j <= i + search; j++) {
        if (j > 0 && j < smoothed.length && (smoothed[j] - smoothed[Math.max(0, j - 3)]) > diff) {
          isMax = false; break;
        }
      }
      if (isMax) {
        onsetFn.push({ idx: i, time: i * dt, strength: diff });
      }
    }
  }

  // Merge onsets within 300ms
  onsetFn.sort((a, b) => a.time - b.time);
  const merged: { time: number; strength: number }[] = [];
  for (const o of onsetFn) {
    const last = merged[merged.length - 1];
    if (!last || o.time - last.time > 0.3) {
      merged.push(o);
    } else if (o.strength > last.strength) {
      merged[merged.length - 1] = o;
    }
  }

  // Take top N by strength
  merged.sort((a, b) => b.strength - a.strength);
  const top = merged.slice(0, count);
  top.sort((a, b) => a.time - b.time);
  return top.map((o) => o.time);
}

// Decode & analyze audio to find best split points for N lyric lines
async function analyze(
  audioUrl: string,
  lineCount: number
): Promise<number[]> {
  // 1. Fetch & decode
  const res = await fetch(audioUrl);
  const buf = await res.arrayBuffer();
  const ctx = new OfflineAudioContext(1, 1, 44100);
  const audio = await ctx.decodeAudioData(buf);
  const samples = audio.getChannelData(0);
  const sr = audio.sampleRate;
  const totalSec = samples.length / sr;

  // 2. Pre-emphasize (high-pass) to reduce bass — highlights vocal range
  const preEmph: number[] = new Array(samples.length);
  preEmph[0] = samples[0];
  for (let i = 1; i < samples.length; i++) {
    preEmph[i] = samples[i] - 0.94 * samples[i - 1];
  }

  // 3. Short-time energy with 50ms windows, 20ms hop
  const winSamples = Math.floor(sr * 0.05);
  const hopSamples = Math.floor(sr * 0.02);
  const rms: number[] = [];

  for (let i = 0; i < preEmph.length - winSamples; i += hopSamples) {
    let sum = 0;
    for (let j = i; j < i + winSamples; j++) sum += preEmph[j] ** 2;
    rms.push(Math.sqrt(sum / winSamples));
  }

  // 4. Heavy smoothing with 400ms window
  const smoothLen = Math.floor(0.4 / 0.02); // ~20 frames
  const smoothed: number[] = [];
  for (let i = 0; i < rms.length; i++) {
    let s = 0;
    let c = 0;
    for (let j = Math.max(0, i - smoothLen); j <= Math.min(rms.length - 1, i + smoothLen); j++) {
      s += rms[j];
      c++;
    }
    smoothed.push(s / c);
  }

  const dt = 0.02; // time per frame (20ms hop)

  // 5. Compute LOCAL adaptive threshold using a rolling median
  const localWindow = Math.floor(2.0 / dt); // 2 seconds
  const localThreshold: number[] = [];
  for (let i = 0; i < smoothed.length; i++) {
    const window: number[] = [];
    const start = Math.max(0, i - localWindow);
    const end = Math.min(smoothed.length - 1, i + localWindow / 2);
    for (let j = start; j <= end; j++) window.push(smoothed[j]);
    window.sort((a, b) => a - b);
    // Median * factor: valleys below 65% of local median are candidates
    localThreshold.push(window[Math.floor(window.length * 0.5)] * 0.65);
  }

  // 6. Find local minima below local threshold
  const candidates: { time: number; score: number }[] = [];
  const minGap = Math.floor(1.0 / dt); // 1 second minimum gap

  for (let i = minGap; i < smoothed.length - minGap; i++) {
    // Must be below local threshold
    if (smoothed[i] > localThreshold[i]) continue;

    // Must be a local minimum in ±0.4s window
    const localSearch = Math.floor(0.4 / dt);
    let isMin = true;
    for (let j = i - localSearch; j <= i + localSearch; j++) {
      if (j >= 0 && j < smoothed.length && smoothed[j] < smoothed[i]) {
        isMin = false;
        break;
      }
    }
    if (!isMin) continue;

    // Score: how deep relative to local threshold (deeper = better)
    const depth = 1 - smoothed[i] / localThreshold[i];
    candidates.push({ time: i * dt, score: depth });
  }

  // 7. Also find onset points — rapid energy increase
  for (let i = 1; i < smoothed.length; i++) {
    const diff = smoothed[i] - smoothed[i - 1];
    if (diff > 0) {
      // Check if this is a peak in the derivative (max rise in 150ms)
      const search = Math.floor(0.15 / dt);
      let isMax = true;
      for (let j = Math.max(1, i - search); j <= Math.min(smoothed.length - 1, i + search); j++) {
        const d2 = smoothed[j] - smoothed[j - 1];
        if (d2 > diff) { isMax = false; break; }
      }
      if (isMax && diff > 0.003) {
        candidates.push({ time: i * dt, score: diff * 50 });
      }
    }
  }

  // 8. Merge candidates within 0.6s of each other (keep highest score)
  candidates.sort((a, b) => a.time - b.time);
  const merged: { time: number; score: number }[] = [];
  for (const c of candidates) {
    const last = merged[merged.length - 1];
    if (!last || c.time - last.time > 0.6) {
      merged.push(c);
    } else if (c.score > last.score) {
      merged[merged.length - 1] = c;
    }
  }

  // 9. Filter to relevant time range (skip intro/outro)
  const startTime = totalSec * 0.03;
  const endTime = totalSec * 0.97;
  const filtered = merged.filter((c) => c.time > startTime && c.time < endTime);

  // 10. If we have enough candidates, select the best N
  if (filtered.length >= lineCount) {
    // Sort by score, pick top 3*lineCount, then sort by time
    filtered.sort((a, b) => b.score - a.score);
    const top = filtered.slice(0, lineCount * 2);
    top.sort((a, b) => a.time - b.time);

    // Dynamic programming: pick N candidates that balance score and spacing
    const selected = pickBest(top, lineCount, totalSec);
    return selected;
  }

  // 11. Fallback: augment with evenly-spaced points mixed with detected candidates
  const vocalStart = filtered.length > 0 ? filtered[0].time - 1 : totalSec * 0.06;
  const vocalEnd = filtered.length > 0 ? filtered[filtered.length - 1].time + 1 : totalSec * 0.94;

  // Insert detected candidates into evenly-spaced grid
  const idealInterval = (vocalEnd - vocalStart) / (lineCount - 1);
  const result: number[] = [];

  for (let i = 0; i < lineCount; i++) {
    const ideal = vocalStart + i * idealInterval;
    // Find closest real candidate within 0.8s
    let best = ideal;
    let bestDist = 0.8;
    for (const c of filtered) {
      const d = Math.abs(c.time - ideal);
      if (d < bestDist) {
        bestDist = d;
        best = c.time;
      }
    }
    result.push(best);
  }

  return result;
}

// Pick N candidates balancing individual score + even spacing
function pickBest(
  cands: { time: number; score: number }[],
  n: number,
  totalSec: number
): number[] {
  if (cands.length <= n) return cands.map((c) => c.time);

  // Greedy: always pick the highest-scoring unused candidate that's
  // reasonably close to where we'd expect the next line to be
  const selected: number[] = [cands[0].time];
  const used = new Set<number>();
  used.add(0);

  for (let k = 1; k < n - 1; k++) {
    const avgGap = (totalSec - selected[k - 1]) / (n - k);
    const ideal = selected[k - 1] + avgGap;

    let bestIdx = -1;
    let bestVal = -Infinity;
    for (let i = 0; i < cands.length; i++) {
      if (used.has(i)) continue;
      const time = cands[i].time;
      if (time <= selected[k - 1] + 0.4) continue;
      const spacingScore = 1 - Math.min(1, Math.abs(time - ideal) / (avgGap * 0.7));
      const combined = cands[i].score * 0.3 + spacingScore * 0.7;
      if (combined > bestVal) {
        bestVal = combined;
        bestIdx = i;
      }
    }
    if (bestIdx >= 0) {
      selected.push(cands[bestIdx].time);
      used.add(bestIdx);
    }
  }

  // Last candidate
  const lastCands = cands.filter((_, i) => !used.has(i) && cands[i].time > selected[selected.length - 1]);
  const last = lastCands.length > 0 ? lastCands[lastCands.length - 1].time : totalSec - 0.5;
  selected.push(last);

  return selected;
}

export default function LyricsAutoTimer({ audioUrl, lines, onDone, onCancel }: Props) {
  const [status, setStatus] = useState<"idle" | "analyzing" | "done">("idle");
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<LyricLine[]>([]);
  const [error, setError] = useState("");
  const [showCalibrate, setShowCalibrate] = useState(false);
  const [refInput, setRefInput] = useState("");
  const calibAudioRef = useRef<{ url: string; lines: string[] }>({ url: "", lines: [] });

  const run = useCallback(async () => {
    setStatus("analyzing");
    setProgress(20);
    setError("");
    try {
      const times = await analyze(audioUrl, lines.length);
      setProgress(90);
      const lyrics: LyricLine[] = lines.map((text, i) => ({
        time: times[i] ?? (i > 0 ? times[i - 1] + 2 : 0),
        text,
      }));
      setResult(lyrics);
      setProgress(100);
      setStatus("done");
      onDone(lyrics);
    } catch (e) {
      setError("分析失败: " + (e instanceof Error ? e.message : "未知错误"));
      setStatus("idle");
    }
  }, [audioUrl, lines, onDone]);

  // Calibrated run: use reference timestamps as anchors
  const runCalibrated = useCallback(async () => {
    const refTimes = refInput
      .split(/[\n,;\s]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map(Number)
      .filter((n) => !isNaN(n) && n > 0);

    if (refTimes.length < 2) {
      setError("至少输入 2 个参考时间点（秒），每行一个");
      return;
    }

    setStatus("analyzing");
    setProgress(10);
    setError("");

    try {
      // Detect onsets from 1s before first reference to end
      const startSec = Math.max(0, refTimes[0] - 1);
      const onsetTimes = await detectOnsets(audioUrl, startSec, lines.length * 3);
      setProgress(60);

      // Build result: use reference times for first N lines, onsets for rest
      const result: number[] = [];
      let onsetIdx = 0;

      for (let i = 0; i < lines.length; i++) {
        if (i < refTimes.length) {
          result.push(refTimes[i]);
          // Skip onsets before this reference
          while (onsetIdx < onsetTimes.length && onsetTimes[onsetIdx] <= refTimes[i] + 0.15) {
            onsetIdx++;
          }
        } else {
          // Find next onset after previous line
          const prev = result[result.length - 1];
          while (onsetIdx < onsetTimes.length && onsetTimes[onsetIdx] <= prev + 0.3) {
            onsetIdx++;
          }
          if (onsetIdx < onsetTimes.length) {
            result.push(onsetTimes[onsetIdx]);
            onsetIdx++;
          } else {
            // Fallback: linear extrapolation
            result.push(prev + 3.5);
          }
        }
      }

      setProgress(90);
      const lyrics: LyricLine[] = lines.map((text, i) => ({
        time: result[i] ?? (i > 0 ? result[i - 1] + 2 : 0),
        text,
      }));
      setResult(lyrics);
      setProgress(100);
      setStatus("done");
      onDone(lyrics);
    } catch (e) {
      setError("校准分析失败: " + (e instanceof Error ? e.message : "未知错误"));
      setStatus("idle");
    }
  }, [audioUrl, lines, onDone, refInput]);

  const formatLRC = () =>
    result
      .map((l) => {
        const m = Math.floor(l.time / 60);
        const s = (l.time % 60).toFixed(2);
        return `[${m.toString().padStart(2, "0")}:${s.padStart(5, "0")}]${l.text}`;
      })
      .join("\n");

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between px-2 py-1 shrink-0">
        <span className="text-xs text-muted">
          {status === "analyzing"
            ? `分析中 ${progress}%`
            : status === "done"
            ? `完成 — ${result.length} 句歌词`
            : `${lines.length} 句歌词待分析`}
        </span>
        <button onClick={onCancel} className="text-xs text-muted hover:text-foreground">
          取消
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-2">
        {status === "idle" && !error && (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
            {!showCalibrate ? (
              <>
                <p className="text-sm text-muted">
                  自动分析音频波形，检测声音低谷来匹配歌词分句。
                </p>
                <p className="text-xs text-muted/60">
                  如果前奏很长效果不好，试试校准模式——手动输入前几句的精确时间。
                </p>
                <button onClick={run} className="mt-2 px-6 py-2.5 rounded-full bg-accent text-white text-sm font-medium">
                  开始自动分析
                </button>
                <button onClick={() => setShowCalibrate(true)} className="text-xs text-accent hover:underline">
                  校准模式（有参考时间点）
                </button>
              </>
            ) : (
              <>
                <p className="text-sm text-muted">输入已知歌词的精确时间点（秒），一行一个：</p>
                <textarea
                  value={refInput}
                  onChange={(e) => setRefInput(e.target.value)}
                  placeholder={"53\n56\n60\n61"}
                  rows={6}
                  className="w-full bg-black/30 border border-border/30 rounded-lg p-2 text-sm text-foreground font-mono outline-none resize-none placeholder:text-muted/40"
                />
                <p className="text-xs text-muted/50">
                  例如输入前 4 句歌词的精确秒数，算法会以此为锚点检测剩余歌词
                </p>
                <div className="flex gap-2">
                  <button onClick={runCalibrated} className="px-6 py-2.5 rounded-full bg-accent text-white text-sm font-medium">
                    校准分析
                  </button>
                  <button onClick={() => setShowCalibrate(false)} className="px-4 py-2.5 text-xs text-muted hover:text-foreground">
                    返回
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {status === "analyzing" && (
          <div className="flex flex-col items-center justify-center h-full gap-4">
            <div className="w-48 h-2 rounded-full bg-border/40 overflow-hidden">
              <div
                className="h-full bg-accent rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-xs text-muted">正在解码音频并分析波形...</p>
          </div>
        )}

        {status === "done" && (
          <>
            <div className="bg-black/40 rounded-lg p-2 mb-2 max-h-40 overflow-y-auto">
              <pre className="text-xs text-muted font-mono whitespace-pre-wrap select-all">
                {formatLRC()}
              </pre>
            </div>
            <p className="text-xs text-muted mb-2">
              复制上方 LRC 内容，粘贴到 src/lib/music-data.ts 对应歌曲替换 rawLyrics
            </p>
            <div className="flex flex-col gap-2">
              {result.slice(0, 40).map((l, i) => (
                <div key={i} className="flex items-center gap-2 text-xs">
                  <span className="text-accent font-mono w-16 shrink-0">
                    {formatShort(l.time)}
                  </span>
                  <span className="text-foreground/70 truncate">{l.text}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {error && (
          <div className="flex flex-col items-center justify-center h-full gap-3">
            <p className="text-sm text-red-400">{error}</p>
            <button
              onClick={run}
              className="px-4 py-1.5 rounded-full bg-accent/20 text-accent text-sm"
            >
              重试
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function formatShort(t: number): string {
  const m = Math.floor(t / 60);
  const s = (t % 60).toFixed(1);
  return `${m}:${s.padStart(4, "0")}`;
}
