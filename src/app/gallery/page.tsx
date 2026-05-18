"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import BackButton from "@/components/BackButton";
import PhotoLightbox from "@/components/PhotoLightbox";
import Masonry from "@/components/Masonry";
import { gsap } from "@/lib/gsap";

export default function GalleryPage() {
  const [photos, setPhotos] = useState<string[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState(-1);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileRef = useRef<HTMLInputElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  // Fetch photo list
  useEffect(() => {
    fetch("/api/upload")
      .then((r) => r.json())
      .then((data: string[]) => setPhotos(data))
      .catch(() => {});
  }, []);

  // Header entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      const els = headerRef.current?.querySelectorAll<HTMLElement>("[data-anim]");
      if (!els?.length) return;
      gsap.fromTo(
        els,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power3.out" }
      );
    }, headerRef);
    return () => ctx.revert();
  }, []);

  const handleUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("只支持图片格式 (JPG/PNG)");
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    const form = new FormData();
    form.append("file", file);

    try {
      const progressTimer = setInterval(() => {
        setUploadProgress((p) => Math.min(p + 10, 90));
      }, 100);

      const res = await fetch("/api/upload", { method: "POST", body: form });
      clearInterval(progressTimer);

      const data = await res.json();
      if (data.ok) {
        setUploadProgress(100);
        setPhotos((prev) => [...prev, data.url]);
        setTimeout(() => setUploading(false), 300);
      } else {
        alert(data.error || "上传失败");
        setUploading(false);
      }
    } catch {
      alert("上传失败");
      setUploading(false);
    }

    if (fileRef.current) fileRef.current.value = "";
  }, []);

  const openLightbox = (idx: number) => setLightboxIdx(idx);
  const closeLightbox = () => setLightboxIdx(-1);
  const prevPhoto = () => setLightboxIdx((i) => (i - 1 + photos.length) % photos.length);
  const nextPhoto = () => setLightboxIdx((i) => (i + 1) % photos.length);

  // Build masonry items with varied heights
  const heights = [280, 380, 220, 340, 300, 420, 260, 360];
  const masonryItems = photos.map((url, i) => ({
    id: String(i),
    img: url,
    url: url,
    height: heights[i % heights.length],
  }));

  return (
    <div className="relative px-4 sm:px-6 pt-16 sm:pt-20 pb-16 sm:pb-20 mx-auto max-w-7xl">
      {/* Header */}
      <div ref={headerRef} className="flex items-center justify-between mb-8">
        <div>
          <BackButton href="/" />
          <h1 data-anim className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight">照片墙</h1>
          <p data-anim className="mt-2 text-sm text-muted">
            记录生活的瞬间 · {photos.length} 张照片
          </p>
        </div>

        <button
          data-anim
          onClick={() => fileRef.current?.click()}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-accent text-white text-sm font-medium hover:bg-accent-hover transition-colors"
          style={{ boxShadow: "0 0 16px rgba(139,92,246,0.3)" }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M8 3v10M3 8h10" />
          </svg>
          上传照片
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleUpload}
          className="hidden"
        />
      </div>

      {/* Uploading indicator */}
      {uploading && (
        <div className="mb-4 p-3 rounded-xl bg-accent-light border border-accent/20">
          <div className="flex items-center gap-3">
            <div className="flex-1 h-1.5 rounded-full bg-border/40 overflow-hidden">
              <div
                className="h-full bg-accent rounded-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <span className="text-xs text-muted">{uploadProgress}%</span>
          </div>
        </div>
      )}

      {/* Masonry grid */}
      {photos.length > 0 && (
        <Masonry
          items={masonryItems}
          ease="power3.out"
          duration={0.6}
          stagger={0.04}
          animateFrom="bottom"
          scaleOnHover={true}
          hoverScale={0.96}
          blurToFocus={true}
          onItemClick={openLightbox}
        />
      )}

      {/* Empty state */}
      {!uploading && photos.length === 0 && (
        <div className="col-span-full text-center py-20">
          <p className="text-5xl mb-4">📸</p>
          <p className="text-muted">还没有照片</p>
          <p className="text-sm text-muted/60 mt-1">点击右上角按钮上传</p>
        </div>
      )}

      {/* Lightbox */}
      {lightboxIdx >= 0 && (
        <PhotoLightbox
          photos={photos}
          active={lightboxIdx}
          onClose={closeLightbox}
          onPrev={prevPhoto}
          onNext={nextPhoto}
        />
      )}
    </div>
  );
}
