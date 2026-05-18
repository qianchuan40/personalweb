"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import gsap from "gsap";
import { playlist } from "@/lib/music-data";
import type { Song, LyricLine } from "@/lib/music-data";
import LyricsPanel from "./LyricsPanel";
import LyricsTimer from "./LyricsTimer";
import LyricsAutoTimer from "./LyricsAutoTimer";

const LS_PREFIX = "lyrics:";
type PlayMode = "sequential" | "repeat-one" | "repeat-all" | "shuffle" | "once";

function loadLyrics(f: string): LyricLine[] | null {
  try { const r = localStorage.getItem(LS_PREFIX + f); return r ? JSON.parse(r) : null; } catch { return null; }
}
function saveLyrics(f: string, l: LyricLine[]) {
  try { localStorage.setItem(LS_PREFIX + f, JSON.stringify(l)); } catch {}
}

// ── SVG icons (Feather/Lucide style, 24x24, 1.8px stroke) ──
const Icon = {
  expand:   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3H5a2 2 0 00-2 2v3M21 8V5a2 2 0 00-2-2h-3M16 21h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3"/></svg>,
  list:     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>,
  prev:     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="19 20 9 12 19 4 19 20"/><line x1="5" y1="19" x2="5" y2="5"/></svg>,
  next:     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg>,
  play:     <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>,
  pause:    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="3" width="5" height="18" rx="1"/><rect x="14" y="3" width="5" height="18" rx="1"/></svg>,
  volume:   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07"/></svg>,
  back:     <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
  close:    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  seq:      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="15 6 19 12 15 18"/></svg>,
  repeatAll:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 014-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 01-4 4H3"/></svg>,
  repeatOne:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 014-4h14"/><path d="M12 12h1.5a1.5 1.5 0 010 3H12v-3"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 01-4 4H3"/></svg>,
  shuffle:  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>,
  once:     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="15 6 19 12 15 18"/></svg>,
};

const modes: { mode: PlayMode; label: string; icon: JSX.Element }[] = [
  { mode: "sequential",  label: "顺序播放", icon: Icon.seq },
  { mode: "repeat-all",  label: "列表循环", icon: Icon.repeatAll },
  { mode: "shuffle",     label: "随机播放", icon: Icon.shuffle },
  { mode: "repeat-one",  label: "单曲循环", icon: Icon.repeatOne },
  { mode: "once",        label: "单曲播放", icon: Icon.once },
];

function fmt(s: number): string {
  if (!s || !isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  return `${m}:${sec(s)}`;
}
function sec(s: number): string { return (Math.floor(s % 60)).toString().padStart(2, "0"); }
function grad(i: number): string {
  const p = ["#8b5cf6, #6366f1","#06b6d4, #3b82f6","#a855f7, #ec4899","#10b981, #06b6d4","#f59e0b, #ef4444","#8b5cf6, #d946ef"];
  return p[i % p.length];
}

export default function MusicPlayer() {
  // ── Core state ──
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(0);
  const [vol, setVol] = useState(0.7);
  const [mode, setMode] = useState<PlayMode>("sequential");
  const [drag, setDrag] = useState(false);
  const [dragPct, setDragPct] = useState(0);

  // ── UI state (normal mode) ──
  const [expanded, setExpanded] = useState(false);
  const [showList, setShowList] = useState(false);
  const [showMode, setShowMode] = useState(false);
  const [timing, setTiming] = useState<"manual" | "auto" | null>(null);

  // ── UI state (fullscreen — COMPLETELY ISOLATED) ──
  const [fs, setFs] = useState(false);
  const [fsShowList, setFsShowList] = useState(false);
  const [fsShowMode, setFsShowMode] = useState(false);

  // ── Refs ──
  const audioRef = useRef<HTMLAudioElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const fsBarRef = useRef<HTMLDivElement | null>(null);
  const fsRef = useRef<HTMLDivElement>(null);
  const fsLyricsRef = useRef<HTMLDivElement>(null);
  const shuffleRef = useRef<number[]>([]);

  const song = playlist[idx];
  const meta = modes.find((m) => m.mode === mode)!;

  const shuffleGen = useCallback(() => {
    const o = Array.from({ length: playlist.length }, (_, i) => i);
    for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
    return o.filter((n) => n !== idx);
  }, [idx]);

  // ── Effects ──
  useEffect(() => {
    const s = playlist[idx];
    if (s.rawLyrics) { const saved = loadLyrics(s.file); if (saved) s.lyrics = saved; }
  }, [idx]);

  useEffect(() => {
    const a = audioRef.current; if (!a) return;
    const onT = () => { if (!drag) setTime(a.currentTime); };
    const onD = () => setDur(a.duration || 0);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnd = () => {
      switch (mode) {
        case "repeat-one": if (a) { a.currentTime = 0; a.play().catch(() => {}); } break;
        case "once": setPlaying(false); break;
        case "shuffle": { const o = shuffleRef.current.length > 0 ? shuffleRef.current : shuffleGen(); const n = o.shift()!; shuffleRef.current = o; setIdx(n); break; }
        case "repeat-all": setIdx((i) => (i + 1) % playlist.length); break;
        default: if (idx < playlist.length - 1) setIdx((i) => i + 1); else setPlaying(false); break;
      }
    };
    a.addEventListener("timeupdate", onT); a.addEventListener("loadedmetadata", onD);
    a.addEventListener("ended", onEnd); a.addEventListener("play", onPlay); a.addEventListener("pause", onPause);
    return () => { a.removeEventListener("timeupdate", onT); a.removeEventListener("loadedmetadata", onD); a.removeEventListener("ended", onEnd); a.removeEventListener("play", onPlay); a.removeEventListener("pause", onPause); };
  }, [idx, mode, drag, shuffleGen]);

  useEffect(() => { const a = audioRef.current; if (!a) return; a.currentTime = 0; setTime(0); setTiming(null); if (playing) a.play().catch(() => setPlaying(false)); }, [idx]);
  useEffect(() => { if (mode === "shuffle") shuffleRef.current = shuffleGen(); }, [mode, shuffleGen]);
  useEffect(() => { if (!fsRef.current) return; if (fs) { gsap.fromTo(fsRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power3.out" }); } }, [fs]);
  useEffect(() => { if (!fs || !fsLyricsRef.current) return; const a = fsLyricsRef.current.querySelector("[data-fs-active]"); if (a) a.scrollIntoView({ behavior: "smooth", block: "center" }); }, [time, fs]);
  useEffect(() => { if (!panelRef.current) return; gsap.to(panelRef.current, { height: expanded ? 420 : 56, duration: 0.35, ease: "power3.out" }); }, [expanded]);

  // ── Callbacks ──
  const startDrag = useCallback((elRef: { current: HTMLDivElement | null }) => (e: React.MouseEvent) => {
    e.preventDefault(); setDrag(true);
    const el = elRef.current; if (!el) return;
    const upd = (ev: MouseEvent) => { const r = el.getBoundingClientRect(); setDragPct(Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width))); };
    const end = (ev: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width));
      if (audioRef.current) { audioRef.current.currentTime = p * dur; setTime(p * dur); }
      setDrag(false); window.removeEventListener("mousemove", upd); window.removeEventListener("mouseup", end);
    };
    upd(e as unknown as MouseEvent);
    window.addEventListener("mousemove", upd); window.addEventListener("mouseup", end);
  }, [dur]);

  const exitFs = useCallback(() => {
    if (fsRef.current) gsap.to(fsRef.current, { opacity: 0, duration: 0.2, onComplete: () => setFs(false) });
    else setFs(false);
  }, []);

  const toggle = useCallback(() => {
    const a = audioRef.current; if (!a) return;
    if (playing) a.pause(); else a.play().catch(() => {});
  }, [playing]);

  const prev = useCallback(() => {
    if (time > 2) { if (audioRef.current) audioRef.current.currentTime = 0; return; }
    if (mode === "shuffle") { const o = shuffleRef.current.length > 0 ? shuffleRef.current : shuffleGen(); const p = o.pop()!; shuffleRef.current = o; setIdx(p); }
    else setIdx((i) => (i - 1 + playlist.length) % playlist.length);
  }, [time, mode, shuffleGen]);

  const nxt = useCallback(() => {
    if (mode === "shuffle") { const o = shuffleRef.current.length > 0 ? shuffleRef.current : shuffleGen(); const n = o.shift()!; shuffleRef.current = o; setIdx(n); }
    else setIdx((i) => (i + 1) % playlist.length);
  }, [mode, shuffleGen]);

  const openFs = useCallback(() => {
    setShowList(false); setShowMode(false);
    setFs(true);
  }, []);

  // ── Derived ──
  const pct = drag ? dragPct * 100 : (dur > 0 ? (time / dur) * 100 : 0);
  const hasLyrics = song.lyrics.length > 1 || (song.lyrics.length === 1 && song.lyrics[0].text.length > 5);
  let activeL = -1;
  if (hasLyrics) for (let i = song.lyrics.length - 1; i >= 0; i--) { if (time >= song.lyrics[i].time) { activeL = i; break; } }

  // ── Shared progress bar render ──
  const progressBar = (r: { current: HTMLDivElement | null }) => (
    <div
      className="py-2 -my-1.5 cursor-pointer group"
      onMouseDown={startDrag(r)}
    >
      <div
        ref={r}
        className="h-[3px] bg-white/[0.06] rounded-full relative group-hover:h-[5px] transition-all duration-150"
      >
        <div className="h-full rounded-full relative transition-all duration-100"
          style={{ width: `${Math.max(0.3, pct)}%`, background: "linear-gradient(90deg, #a78bfa, #818cf8)", boxShadow: "0 0 6px rgba(139,92,246,0.35)" }}>
          <div className={`absolute -right-[5px] top-1/2 -translate-y-1/2 w-[10px] h-[10px] bg-white rounded-full shadow-md shadow-purple-500/30 transition-all ${drag ? "scale-125 opacity-100" : "opacity-0 group-hover:opacity-100"}`} />
        </div>
      </div>
    </div>
  );

  // ── Shared mode menu ──
  const modeMenu = (onSelect: (m: PlayMode) => void) => (
    <div className="absolute bottom-full left-0 mb-1.5 w-44 bg-[#111128]/95 backdrop-blur-xl border border-white/[0.08] rounded-xl py-1 shadow-2xl shadow-black/40 z-50"
      onClick={(e) => e.stopPropagation()}>
      {modes.map((m) => (
        <button key={m.mode} onClick={() => onSelect(m.mode)}
          className={`w-full flex items-center gap-3 px-3.5 py-2 text-xs transition-colors ${m.mode === mode ? "text-violet-400" : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]"}`}>
          <span className="w-5 flex justify-center">{m.icon}</span> {m.label}
        </button>
      ))}
    </div>
  );

  // ── Shared playlist ──
  const playlistPanel = (onPick: (i: number) => void) => (
    <div className="bg-[#0e0e1c]/95 backdrop-blur-xl border-t border-white/[0.05]">
      <div className="mx-auto max-w-5xl px-4 py-3">
        <div className="flex items-center justify-between mb-2">
          <p className="text-[11px] text-slate-500">播放列表 · {playlist.length} 首</p>
          <span className="text-[11px] text-violet-400 flex items-center gap-1.5">{meta.icon} {meta.label}</span>
        </div>
        {playlist.map((s, i) => {
          const active = i === idx;
          return (
            <button key={s.file} onClick={() => onPick(i)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${active ? "bg-violet-500/[0.08]" : "hover:bg-white/[0.03]"}`}>
              <span className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${active ? "text-white" : "text-slate-500"}`}
                style={{ background: `linear-gradient(135deg, ${grad(i)})` }}>
                {active && playing
                  ? <span className="flex gap-[2px]"><span className="w-[2px] h-3 bg-white rounded-full animate-pulse"/><span className="w-[2px] h-4 bg-white rounded-full animate-pulse" style={{animationDelay:"0.15s"}}/><span className="w-[2px] h-2 bg-white rounded-full animate-pulse" style={{animationDelay:"0.3s"}}/></span>
                  : s.title[0]}
              </span>
              <div className="text-left min-w-0 flex-1">
                <p className={`truncate text-[13px] ${active ? "text-violet-300 font-medium" : "text-slate-300"}`}>{s.title}</p>
                <p className="text-[11px] text-slate-500 truncate">{s.artist}</p>
              </div>
              {active && <span className="text-[10px] text-violet-400/70 shrink-0">播放中</span>}
            </button>
          );
        })}
      </div>
    </div>
  );

  // ═══════════════════════════════════════════
  // RENDER
  // ═══════════════════════════════════════════
  return (
    <>
      <audio ref={audioRef} src={song.file} preload="auto" />

      {/* ── Fullscreen ── */}
      {fs && (
        <div ref={fsRef} className="fixed inset-0 z-[100] bg-[#060610] flex flex-col select-none"
          onClick={(e) => { if (e.target === e.currentTarget) exitFs(); }}>
          {/* Top bar */}
          <div className="flex items-center justify-between px-5 py-3 shrink-0">
            <button onClick={exitFs} className="p-2 -ml-2 text-slate-500 hover:text-white transition-colors">{Icon.back}</button>
            <span className="text-[11px] text-slate-600 tabular-nums">{idx + 1} / {playlist.length}</span>
            <div className="w-10" />
          </div>

          {/* Content */}
          <div className="flex-1 flex flex-col lg:flex-row gap-6 px-6 lg:px-14 overflow-hidden">
            {/* Cover */}
            <div className="shrink-0 flex items-center justify-center lg:w-[42%] pt-4 lg:pt-0">
              <div className="w-44 h-44 sm:w-52 sm:h-52 lg:w-72 lg:h-72 rounded-2xl flex items-center justify-center text-5xl font-bold"
                style={{ background: `linear-gradient(135deg, ${grad(idx)})`, boxShadow: "0 24px 80px rgba(139,92,246,0.1)" }}>
                {song.title[0]}
              </div>
            </div>

            {/* Right panel */}
            <div className="flex-1 flex flex-col min-h-0 lg:py-6">
              <div className="shrink-0 mb-3">
                <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">{song.title}</h1>
                <p className="text-sm text-slate-400 mt-1.5">{song.artist}</p>
              </div>

              {hasLyrics && (
                <div ref={fsLyricsRef} className="flex-1 overflow-y-auto min-h-0 mask-gradient">
                  <div className="flex flex-col gap-3 py-4 pr-2">
                    {song.lyrics.map((line, i) => (
                      <p key={i} data-fs-active={i === activeL ? "true" : undefined}
                        className={`transition-all duration-300 ${i === activeL ? "text-white text-lg font-medium" : i === activeL - 1 || i === activeL + 1 ? "text-slate-500/70 text-sm" : "text-slate-700 text-xs"}`}>
                        {line.text}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {/* Progress */}
              <div className="shrink-0 mt-3 space-y-1.5">
                {progressBar(fsBarRef)}
                <div className="flex justify-between text-[11px] text-slate-500 tabular-nums">
                  <span>{fmt(drag ? dragPct * dur : time)}</span>
                  <span>{fmt(dur)}</span>
                </div>
              </div>

              {/* Controls row */}
              <div className="shrink-0 flex items-center justify-between py-3">
                <div className="relative">
                  <button onClick={() => setFsShowMode(!fsShowMode)}
                    className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors px-2 py-1.5 rounded-lg hover:bg-white/[0.04]">
                    {meta.icon} <span className="hidden sm:inline">{meta.label}</span>
                  </button>
                  {fsShowMode && modeMenu((m) => { setMode(m); setFsShowMode(false); })}
                </div>
                <div className="flex items-center gap-4">
                  <button onClick={prev} className="p-1.5 text-slate-400 hover:text-white transition-colors">{Icon.prev}</button>
                  <button onClick={toggle}
                    className="w-11 h-11 rounded-full bg-violet-500 text-white flex items-center justify-center hover:bg-violet-400 transition-colors"
                    style={{ boxShadow: "0 0 18px rgba(139,92,246,0.25)" }}>
                    {playing ? Icon.pause : Icon.play}
                  </button>
                  <button onClick={nxt} className="p-1.5 text-slate-400 hover:text-white transition-colors">{Icon.next}</button>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-500">{Icon.volume}</span>
                  <input type="range" min="0" max="1" step="0.05" value={vol}
                    onChange={(e) => { const v = parseFloat(e.target.value); setVol(v); if (audioRef.current) audioRef.current.volume = v; }}
                    className="w-20 accent-violet-500 h-1" />
                  <div className="relative ml-1">
                    <button onClick={() => setFsShowList(!fsShowList)}
                      className="p-1.5 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-white/[0.04]">
                      {Icon.list}
                    </button>
                    {fsShowList && (
                      <div className="absolute bottom-full right-0 mb-2 w-56 bg-[#111128]/95 backdrop-blur-xl border border-white/[0.08] rounded-xl shadow-2xl shadow-black/40 z-50 max-h-64 overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}>
                        <p className="text-[11px] text-slate-500 px-4 pt-2.5 pb-1.5">播放列表</p>
                        {playlist.map((s, i) => (
                          <button key={s.file} onClick={() => { setIdx(i); setFsShowList(false); }}
                            className={`w-full flex items-center gap-2.5 px-4 py-2 text-xs transition-colors ${i === idx ? "text-violet-400 bg-violet-500/[0.08]" : "text-slate-400 hover:text-white hover:bg-white/[0.04]"}`}>
                            <span className="truncate flex-1 text-left">{s.title}</span>
                            <span className="text-slate-600 shrink-0 text-[11px]">{s.artist}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════
          Bottom player bar
          ═══════════════════════════════════════ */}
      <div ref={panelRef}
        className="fixed bottom-0 left-0 right-0 z-[60] bg-[#08081a]/95 backdrop-blur-xl border-t border-white/[0.04] overflow-hidden"
        style={{ height: 56 }}>
        <div className="mx-auto max-w-5xl px-4 h-full flex flex-col">
          {/* Progress */}
          <div className="shrink-0 pt-[3px] pb-[2px]">
            {progressBar(barRef)}
          </div>

          {/* Row */}
          <div className="flex items-center gap-3 flex-1 min-h-0">
            {/* Expand to fullscreen */}
            <button onClick={openFs}
              className="shrink-0 p-1.5 -ml-1 text-slate-500 hover:text-slate-300 hover:bg-white/[0.04] rounded-lg transition-all"
              title="全屏模式">
              {Icon.expand}
            </button>

            {/* Song info */}
            <button onClick={() => setExpanded((v) => !v)} className="text-left min-w-0 flex-1">
              <p className="text-[13px] font-medium truncate text-slate-200 leading-tight">{song.title}</p>
              <p className="text-[11px] text-slate-500 truncate leading-tight">{song.artist}</p>
            </button>

            {/* Time */}
            <div className="flex items-center gap-1 text-[11px] text-slate-500 shrink-0 tabular-nums">
              <span>{fmt(drag ? dragPct * dur : time)}</span>
              <span className="text-slate-700">/</span>
              <span>{fmt(dur)}</span>
            </div>

            {/* Play controls */}
            <div className="flex items-center gap-0 shrink-0">
              <button onClick={prev} className="p-1.5 text-slate-400 hover:text-white transition-colors">{Icon.prev}</button>
              <button onClick={toggle}
                className="p-1.5 rounded-full bg-violet-500 text-white hover:bg-violet-400 transition-colors mx-0.5"
                style={{ boxShadow: "0 0 10px rgba(139,92,246,0.2)" }}>
                {playing ? Icon.pause : Icon.play}
              </button>
              <button onClick={nxt} className="p-1.5 text-slate-400 hover:text-white transition-colors">{Icon.next}</button>
            </div>

            {/* Mode */}
            <div className="relative shrink-0">
              <button onClick={() => setShowMode(!showMode)}
                className="flex p-1.5 text-slate-500 hover:text-slate-300 transition-colors rounded-lg hover:bg-white/[0.04]">
                {meta.icon}
              </button>
              {showMode && modeMenu((m) => { setMode(m); setShowMode(false); })}
            </div>

            {/* Playlist */}
            <button onClick={() => setShowList(!showList)}
              className="flex p-1.5 -mr-1 text-slate-500 hover:text-slate-300 transition-colors rounded-lg hover:bg-white/[0.04]">
              {Icon.list}
            </button>
          </div>
        </div>
      </div>

      {/* Normal playlist drawer — outside overflow-hidden so it's visible */}
      {showList && (
        <div className="fixed bottom-14 left-0 right-0 z-[61] max-h-72 overflow-y-auto"
          onClick={() => setShowList(false)}>
          {playlistPanel((i) => { setIdx(i); setShowList(false); })}
        </div>
      )}
    </>
  );
}
