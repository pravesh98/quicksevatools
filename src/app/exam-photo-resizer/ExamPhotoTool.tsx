"use client";

import { useState, useRef } from "react";
import { Download, Upload } from "lucide-react";

const PRESETS = [
  { id: "upsc", label: "UPSC Photo (550×550)", width: 550, height: 550, targetKb: 150 },
  { id: "ssc", label: "SSC Photo (3.5×4.5 cm)", width: 413, height: 531, targetKb: 45 },
  { id: "ssc_sig", label: "SSC Signature (<20 KB)", width: 472, height: 236, targetKb: 18 },
  { id: "passport", label: "Indian Passport (35×45 mm)", width: 413, height: 531, targetKb: 250 },
  { id: "pan", label: "PAN Card (NSDL / UTI)", width: 213, height: 213, targetKb: 45 },
];

const PRESET_COPY: Record<string, { badge: string; title: string; desc: string }> = {
  upsc: {
    badge: "UPSC Civil Services",
    title: "UPSC Photo Resizer (550×550 px, 20–300 KB)",
    desc: "Resize and compress your passport photograph to official UPSC square dimensions (550×550 px) under 150 KB in one tap.",
  },
  ssc: {
    badge: "SSC CGL / CHSL / MTS",
    title: "SSC Photo Resizer (3.5×4.5 cm, Under 50 KB)",
    desc: "Resize your photo to 3.5×4.5 cm (413×531 px) and compress cleanly below 50 KB for SSC online application forms.",
  },
  ssc_sig: {
    badge: "SSC Signature",
    title: "SSC Signature Resizer (Under 20 KB)",
    desc: "Fit your scanned signature cleanly onto a white background under 20 KB without stretching or blurring.",
  },
  passport: {
    badge: "Passport Seva India",
    title: "Indian Passport Photo Prep (35×45 mm)",
    desc: "Crop and format your photo to official 35×45 mm (413×531 px) Indian Passport proportions with a clean white background.",
  },
  pan: {
    badge: "NSDL / UTIITSL PAN",
    title: "PAN Card Photo Resizer (213×213 px, Under 50 KB)",
    desc: "Resize your photo to 213×213 px square dimensions under 50 KB for NSDL and UTIITSL PAN card applications.",
  },
};

export function ExamPhotoTool({
  initialPreset = "ssc",
  showDynamicHeader = true,
}: {
  initialPreset?: "upsc" | "ssc" | "ssc_sig" | "passport" | "pan";
  showDynamicHeader?: boolean;
}) {
  const init = PRESETS.find((x) => x.id === initialPreset) || PRESETS[1];
  const [presetId, setPresetId] = useState(init.id);
  const [width, setWidth] = useState(init.width);
  const [height, setHeight] = useState(init.height);
  const [targetKb, setTargetKb] = useState(init.targetKb);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [resultSizeKb, setResultSizeKb] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectPreset = (id: string) => {
    setPresetId(id);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setResultSizeKb(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    const p = PRESETS.find((x) => x.id === id);
    if (p) {
      setWidth(p.width);
      setHeight(p.height);
      setTargetKb(p.targetKb);
    }
  };

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    const img = new Image();
    const reader = new FileReader();
    reader.onload = () => {
      img.onload = async () => {
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, width, height);

        // Preserve aspect ratio: center-crop for photos, contain-fit for wide signatures
        const isSignature = presetId === "ssc_sig";
        if (isSignature) {
          const scale = Math.min(width / img.width, height / img.height);
          const dw = img.width * scale;
          const dh = img.height * scale;
          ctx.drawImage(img, (width - dw) / 2, (height - dh) / 2, dw, dh);
        } else {
          const scale = Math.max(width / img.width, height / img.height);
          const sw = width / scale;
          const sh = height / scale;
          const sx = (img.width - sw) / 2;
          const sy = (img.height - sh) / 2;
          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, width, height);
        }

        let low = 0.08;
        let high = 0.96;
        let bestBlob: Blob | null = null;

        for (let i = 0; i < 9; i++) {
          const mid = (low + high) / 2;
          const blob = await new Promise<Blob | null>((res) =>
            canvas.toBlob((b) => res(b), "image/jpeg", mid)
          );
          if (!blob) break;
          if (blob.size / 1024 <= targetKb) {
            bestBlob = blob;
            low = mid;
          } else {
            high = mid;
          }
        }
        if (!bestBlob) {
          bestBlob = await new Promise<Blob | null>((res) =>
            canvas.toBlob((b) => res(b), "image/jpeg", 0.1)
          );
        }
        if (bestBlob) {
          setResultSizeKb(Math.round((bestBlob.size / 1024) * 10) / 10);
          setPreviewUrl(URL.createObjectURL(bestBlob));
        }
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const activeCopy = PRESET_COPY[presetId] || PRESET_COPY.ssc;

  return (
    <div className="space-y-8">
      {showDynamicHeader && (
        <header className="space-y-2.5 max-w-3xl">
          <span className="inline-block rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-semibold text-amber-800">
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
        <div className="text-xs font-semibold text-slate-600">
          Choose Exam or Document Preset
        </div>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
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

      {/* Materialize CSS Form Inputs */}
      <div className="grid gap-x-5 gap-y-2 sm:grid-cols-3">
        <div className="m-input-field">
          <input
            id="photoW"
            type="number"
            inputMode="numeric"
            value={width}
            onChange={(e) => setWidth(Number(e.target.value) || 200)}
          />
          <label htmlFor="photoW">Width (px)</label>
        </div>
        <div className="m-input-field">
          <input
            id="photoH"
            type="number"
            inputMode="numeric"
            value={height}
            onChange={(e) => setHeight(Number(e.target.value) || 200)}
          />
          <label htmlFor="photoH">Height (px)</label>
        </div>
        <div className="m-input-field">
          <input
            id="targetKb"
            type="number"
            inputMode="numeric"
            value={targetKb}
            onChange={(e) => setTargetKb(Number(e.target.value) || 20)}
          />
          <label htmlFor="targetKb">Maximum File Size (KB)</label>
        </div>
      </div>

      <label className="block rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/80 p-6 sm:p-8 text-center cursor-pointer hover:border-purple-500 transition-colors">
        <Upload className="h-7 w-7 text-purple-600 mx-auto mb-2" />
        <span className="text-sm sm:text-base font-bold text-slate-800 block">
          Tap to Upload Photo or Signature (JPG / PNG)
        </span>
        <span className="text-xs text-slate-500 mt-1 block">
          Resized to {width}×{height}px and compressed under {targetKb} KB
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
            alt="Resized exam photo preview"
            className="max-h-44 rounded-lg border border-slate-300 bg-white shadow-sm"
          />
          <div className="space-y-3 text-center sm:text-left w-full sm:w-auto">
            <div className="text-sm font-bold text-slate-900">
              Ready: {width}×{height}px • {resultSizeKb} KB
            </div>
            <p className="text-xs text-slate-600">
              Compressed to JPG with a clean white background so government portals accept it.
            </p>
            <a
              href={previewUrl}
              download={`quickseva-${presetId}-${resultSizeKb}kb.jpg`}
              className="m-btn w-full sm:w-auto"
            >
              <Download className="h-4 w-4" />
              <span>Download Photo ({resultSizeKb} KB)</span>
            </a>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
