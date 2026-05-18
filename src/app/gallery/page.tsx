"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import BackButton from "@/components/BackButton";
import PhotoLightbox from "@/components/PhotoLightbox";
import { gsap } from "@/lib/gsap";

export default function GalleryPage() {
  const [photos, setPhotos] = useState<string[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState(-1);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileRef = useRef<HTMLInputElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  // Fetch photo list
  useEffect(() => {
    fetch("/api/upload")
      .then((r) => r.json())
      .then((data: string[]) => setPhotos(data))
      .catch(() => {});
  }, []);

  // GSAP entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gridRef.current?.querySelectorAll<HTMLElement>("[data-photo]");
      if (!items?.length) return;
      gsap.fromTo(
        items,
        { y: 24, opacity: 0, scale: 0.95 },
        {
          y: 0, opacity: 1, scale: 1,
          duration: 0.5, stagger: 0.06, ease: "power3.out",
        }
      );
    }, gridRef);
    return () => ctx.revert();
  }, [photos.length]);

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
      // Simulate progress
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

    // Reset input
    if (fileRef.current) fileRef.current.value = "";
  }, []);

  const openLightbox = (idx: number) => setLightboxIdx(idx);
  const closeLightbox = () => setLightboxIdx(-1);
  const prevPhoto = () => setLightboxIdx((i) => (i - 1 + photos.length) % photos.length);
  const nextPhoto = () => setLightboxIdx((i) => (i + 1) % photos.length);

  return (
    <div className="relative px-4 sm:px-6 pt-16 sm:pt-20 pb-16 sm:pb-20 mx-auto max-w-5xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <BackButton href="/" />
          <h1 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight">照片墙</h1>
          <p className="mt-2 text-sm text-muted">
            记录生活的瞬间 · {photos.length} 张照片
          </p>
        </div>

        <button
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

      {/* Photo grid */}
      <div
        ref={gridRef}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
      >
        {photos.map((url, i) => (
          <button
            key={url}
            data-photo
            onClick={() => openLightbox(i)}
            className="relative group aspect-square rounded-xl overflow-hidden border border-border/30 bg-muted-light hover:border-accent/40 transition-colors"
          >
            <img
              src={url}
              alt={`照片 ${i + 1}`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {/* Hover glow */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(139,92,246,0.15) 0%, transparent 70%)",
              }}
            />
          </button>
        ))}

        {/* Empty state */}
        {!uploading && photos.length === 0 && (
          <div className="col-span-full text-center py-20">
            <p className="text-5xl mb-4">📸</p>
            <p className="text-muted">还没有照片</p>
            <p className="text-sm text-muted/60 mt-1">点击右上角按钮上传</p>
          </div>
        )}
      </div>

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
