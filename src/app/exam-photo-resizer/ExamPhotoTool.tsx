"use client";

import { useState } from "react";
import { Download } from "lucide-react";

const PRESETS = [
  { id: "upsc", label: "UPSC Civil Services Photo", width: 550, height: 550, targetKb: 150 },
  { id: "ssc", label: "SSC Photo (3.5×4.5 cm)", width: 413, height: 531, targetKb: 45 },
  { id: "ssc_sig", label: "SSC Signature", width: 472, height: 236, targetKb: 18 },
  { id: "passport", label: "Indian Passport (35×45 mm)", width: 413, height: 531, targetKb: 250 },
  { id: "pan", label: "PAN Card (NSDL/UTIITSL)", width: 213, height: 213, targetKb: 45 },
];

export function ExamPhotoTool() {
  const [presetId, setPresetId] = useState("ssc");
  const [width, setWidth] = useState(413);
  const [height, setHeight] = useState(531);
  const [targetKb, setTargetKb] = useState(45);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [resultSizeKb, setResultSizeKb] = useState<number | null>(null);

  const selectPreset = (id: string) => {
    setPresetId(id);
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
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        // Binary search JPEG quality to hit <= targetKb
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

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-6">
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => selectPreset(p.id)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer ${
              presetId === p.id ? "bg-sky-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-3 text-sm">
        <label className="space-y-1">
          <span className="text-xs font-semibold text-slate-600">Width (px)</span>
          <input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value) || 200)} className="w-full rounded-lg border border-slate-300 px-3 py-2" />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold text-slate-600">Height (px)</span>
          <input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value) || 200)} className="w-full rounded-lg border border-slate-300 px-3 py-2" />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold text-slate-600">Max File Size (KB)</span>
          <input type="number" value={targetKb} onChange={(e) => setTargetKb(Number(e.target.value) || 20)} className="w-full rounded-lg border border-slate-300 px-3 py-2" />
        </label>
      </div>

      <label className="block rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center cursor-pointer hover:border-sky-400">
        <span className="text-sm font-semibold text-slate-700 block">Upload Photo or Signature (JPG / PNG)</span>
        <span className="text-xs text-slate-500 mt-1 block">Automatically resized &amp; compressed below {targetKb} KB in-browser</span>
        <input type="file" accept="image/*" onChange={(e) => handleFile(e.target.files?.[0])} className="hidden" />
      </label>

      {previewUrl && (
        <div className="flex flex-col sm:flex-row items-center gap-6 rounded-xl border border-slate-200 p-4 bg-slate-50">
          <img src={previewUrl} alt="Resized output" className="max-h-44 rounded-lg border border-slate-300 bg-white" />
          <div className="space-y-3">
            <div className="text-sm font-bold text-slate-900">
              Output: {width}×{height}px • {resultSizeKb} KB
            </div>
            <a
              href={previewUrl}
              download={`exam-photo-${presetId}-${resultSizeKb}kb.jpg`}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" />
              Download Resized JPG
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
