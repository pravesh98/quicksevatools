"use client";

import { useState, useRef } from "react";
import { Download, Upload } from "lucide-react";

const SOCIAL_PRESETS = [
  { id: "reels", label: "Instagram Reels / Story (9:16)", w: 1080, h: 1920 },
  { id: "linkedin", label: "LinkedIn Portrait (4:5)", w: 1080, h: 1350 },
  { id: "square", label: "Instagram Square (1:1)", w: 1080, h: 1080 },
  { id: "youtube", label: "YouTube Thumbnail (16:9)", w: 1280, h: 720 },
];

const SOCIAL_COPY: Record<string, { badge: string; title: string; desc: string }> = {
  reels: {
    badge: "Instagram Reels & Stories",
    title: "Instagram Reels & Story Image Resizer (9:16)",
    desc: "Frame vertical covers and Story graphics cleanly to 1080×1920 px without awkward cropping on mobile.",
  },
  linkedin: {
    badge: "LinkedIn Mobile Feed",
    title: "LinkedIn Portrait Post Resizer (4:5)",
    desc: "Export crisp 1080×1350 px vertical images that take up maximum screen space on the mobile LinkedIn feed.",
  },
  square: {
    badge: "Instagram & Carousels",
    title: "Square Social Post Resizer (1:1)",
    desc: "Crop photos neatly into 1080×1080 px square format for Instagram posts, WhatsApp status, and carousels.",
  },
  youtube: {
    badge: "YouTube Creators",
    title: "YouTube Thumbnail Resizer (16:9)",
    desc: "Export sharp 1280×720 px widescreen thumbnails ready for YouTube Studio uploads.",
  },
};

export function SocialResizerTool({
  initialPreset = "reels",
  showDynamicHeader = true,
}: {
  initialPreset?: "reels" | "linkedin" | "square" | "youtube";
  showDynamicHeader?: boolean;
}) {
  const [presetId, setPresetId] = useState<string>(initialPreset);
  const [quality, setQuality] = useState(90);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [sizeKb, setSizeKb] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectPreset = (id: string) => {
    setPresetId(id);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setSizeKb(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const active = SOCIAL_PRESETS.find((p) => p.id === presetId) || SOCIAL_PRESETS[0];

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    const img = new Image();
    const reader = new FileReader();
    reader.onload = () => {
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = active.w;
        canvas.height = active.h;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";

        const scale = Math.max(active.w / img.width, active.h / img.height);
        const sw = active.w / scale;
        const sh = active.h / scale;
        const sx = (img.width - sw) / 2;
        const sy = (img.height - sh) / 2;

        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, active.w, active.h);
        canvas.toBlob(
          (blob) => {
            if (!blob) return;
            setSizeKb(Math.round(blob.size / 1024));
            setPreviewUrl(URL.createObjectURL(blob));
          },
          "image/jpeg",
          quality / 100
        );
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const activeCopy = SOCIAL_COPY[presetId] || SOCIAL_COPY.reels;

  return (
    <div className="space-y-8">
      {showDynamicHeader && (
        <header className="space-y-2.5 max-w-3xl">
          <span className="inline-block rounded-full bg-indigo-50 border border-indigo-200 px-3 py-1 text-xs font-semibold text-indigo-700">
            {activeCopy.badge}
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
            {activeCopy.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{activeCopy.desc}</p>
        </header>
      )}

      <div className="m-card p-5 sm:p-7 space-y-6">
      <div className="space-y-2">
        <div className="text-xs font-semibold text-slate-600">Select Platform Format</div>
        <div className="flex flex-wrap gap-2">
          {SOCIAL_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => selectPreset(p.id)}
              className={`m-chip ${presetId === p.id ? "active" : ""}`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-sm space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
          <span>Export Image Quality</span>
          <span className="text-purple-700">{quality}%</span>
        </div>
        <input
          type="range"
          min={50}
          max={100}
          value={quality}
          onChange={(e) => setQuality(Number(e.target.value))}
          className="m-range"
        />
      </div>

      <label className="block rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/80 p-6 sm:p-8 text-center cursor-pointer hover:border-purple-500 transition-colors">
        <Upload className="h-7 w-7 text-purple-600 mx-auto mb-2" />
        <span className="text-sm sm:text-base font-bold text-slate-800 block">
          Tap to Upload Photo ({active.w}×{active.h} px)
        </span>
        <span className="text-xs text-slate-500 mt-1 block">
          Center-cropped cleanly to exact platform dimensions
        </span>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={(e) => handleFile(e.target.files?.[0])}
          className="hidden"
        />
      </label>

      {previewUrl && (
        <div className="flex flex-col sm:flex-row items-center gap-6 rounded-2xl border border-slate-200 p-4 sm:p-5 bg-slate-50">
          <img
            src={previewUrl}
            alt="Formatted social post preview"
            className="max-h-56 rounded-lg border border-slate-300 shadow-sm"
          />
          <div className="space-y-3 text-center sm:text-left w-full sm:w-auto">
            <div className="text-sm font-bold text-slate-900">
              {active.w}×{active.h} px • {sizeKb} KB
            </div>
            <a
              href={previewUrl}
              download={`quickseva-${active.id}-${active.w}x${active.h}.jpg`}
              className="m-btn w-full sm:w-auto"
            >
              <Download className="h-4 w-4" />
              <span>Download Cropped Image</span>
            </a>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
