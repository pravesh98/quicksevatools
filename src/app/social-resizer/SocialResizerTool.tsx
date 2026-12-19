"use client";

import { useState } from "react";
import { Download } from "lucide-react";

const SOCIAL_PRESETS = [
  { id: "reels", label: "Instagram Reels / Story (9:16)", w: 1080, h: 1920 },
  { id: "linkedin", label: "LinkedIn Portrait (4:5)", w: 1080, h: 1350 },
  { id: "square", label: "Instagram Square (1:1)", w: 1080, h: 1080 },
  { id: "youtube", label: "YouTube Thumbnail (16:9)", w: 1280, h: 720 },
];

export function SocialResizerTool() {
  const [presetId, setPresetId] = useState("reels");
  const [quality, setQuality] = useState(90);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [sizeKb, setSizeKb] = useState<number | null>(null);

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

        // Center-crop cover fit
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

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-6">
      <div className="flex flex-wrap gap-2">
        {SOCIAL_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPresetId(p.id)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer ${
              presetId === p.id ? "bg-sky-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <label className="block max-w-xs space-y-1 text-sm">
        <span className="text-xs font-semibold text-slate-600">JPEG Quality: {quality}%</span>
        <input
          type="range"
          min={50}
          max={100}
          value={quality}
          onChange={(e) => setQuality(Number(e.target.value))}
          className="w-full"
        />
      </label>

      <label className="block rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center cursor-pointer hover:border-sky-400">
        <span className="text-sm font-semibold text-slate-700 block">Upload Image to Crop &amp; Resize ({active.w}×{active.h})</span>
        <input type="file" accept="image/*" onChange={(e) => handleFile(e.target.files?.[0])} className="hidden" />
      </label>

      {previewUrl && (
        <div className="flex flex-col sm:flex-row items-center gap-6 rounded-xl border border-slate-200 p-4 bg-slate-50">
          <img src={previewUrl} alt="Social output" className="max-h-52 rounded-lg border border-slate-300" />
          <div className="space-y-3">
            <div className="text-sm font-bold text-slate-900">
              {active.w}×{active.h}px • {sizeKb} KB
            </div>
            <a
              href={previewUrl}
              download={`quickseva-${active.id}-${active.w}x${active.h}.jpg`}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" />
              Download Cropped Image
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
