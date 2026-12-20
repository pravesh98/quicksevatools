"use client";

import { useState, useRef } from "react";
import { PDFDocument } from "pdf-lib";
import { Upload, Download, Trash2, ArrowUp, ArrowDown, AlertCircle } from "lucide-react";

const MAX_IMAGES = 20;

async function fileToJpegBytes(file: File): Promise<{ bytes: Uint8Array; width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        URL.revokeObjectURL(url);
        reject(new Error("Canvas unavailable"));
        return;
      }
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      canvas.toBlob(
        async (blob) => {
          URL.revokeObjectURL(url);
          if (!blob) {
            reject(new Error("Could not encode image"));
            return;
          }
          const buf = await blob.arrayBuffer();
          resolve({ bytes: new Uint8Array(buf), width: img.width, height: img.height });
        },
        "image/jpeg",
        0.92
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(`Could not read ${file.name}`));
    };
    img.src = url;
  });
}

const LAYOUT_COPY = {
  single: {
    badge: "Documents • Marksheets • Bills",
    title: "Convert JPG & PNG Photos to A4 PDF",
    desc: "Place each photo or scanned document onto its own crisp A4 page, reorder them easily, and download one clean PDF.",
  },
  id_card: {
    badge: "Aadhaar • PAN • Voter ID • DL",
    title: "Combine Front & Back ID Card on 1 A4 PDF",
    desc: "Upload the front photo first and back photo second to place both sides neatly onto a single A4 sheet for printing or KYC uploads.",
  },
} as const;

export function ImageToPdfTool({
  initialLayout = "single",
  showDynamicHeader = true,
}: {
  initialLayout?: "single" | "id_card";
  showDynamicHeader?: boolean;
}) {
  const [layout, setLayout] = useState<"single" | "id_card">(initialLayout);
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const switchLayout = (next: "single" | "id_card") => {
    setLayout(next);
    setFiles([]);
    setError("");
    setStatus("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    setError("");
    setStatus("");
    const imgs = Array.from(list).filter((f) => f.type.startsWith("image/"));
    if (imgs.length === 0) {
      setError("Please select valid JPG, PNG, or WebP images.");
      return;
    }
    setFiles((prev) => [...prev, ...imgs].slice(0, MAX_IMAGES));
  };

  const moveFile = (idx: number, dir: -1 | 1) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= files.length) return;
    setFiles((prev) => {
      const copy = [...prev];
      [copy[idx], copy[nextIdx]] = [copy[nextIdx], copy[idx]];
      return copy;
    });
  };

  const handleCreatePdf = async () => {
    if (files.length === 0) {
      setError("Please add at least 1 image first.");
      return;
    }
    setBusy(true);
    setError("");
    setStatus("");
    try {
      const pdfDoc = await PDFDocument.create();
      const pageW = 595; // A4 width pt
      const pageH = 842; // A4 height pt
      const margin = 32;

      if (layout === "single") {
        for (const f of files) {
          const { bytes } = await fileToJpegBytes(f);
          const jpg = await pdfDoc.embedJpg(bytes);
          const page = pdfDoc.addPage([pageW, pageH]);
          const maxW = pageW - margin * 2;
          const maxH = pageH - margin * 2;
          const scale = Math.min(maxW / jpg.width, maxH / jpg.height);
          const dw = jpg.width * scale;
          const dh = jpg.height * scale;
          page.drawImage(jpg, {
            x: (pageW - dw) / 2,
            y: (pageH - dh) / 2,
            width: dw,
            height: dh,
          });
        }
      } else {
        // 2-Up ID Card layout (Front & Back on one A4 page)
        for (let i = 0; i < files.length; i += 2) {
          const page = pdfDoc.addPage([pageW, pageH]);
          const pair = [files[i], files[i + 1]].filter(Boolean);
          for (let slot = 0; slot < pair.length; slot++) {
            const { bytes } = await fileToJpegBytes(pair[slot]);
            const jpg = await pdfDoc.embedJpg(bytes);
            const maxW = pageW - margin * 2;
            const maxH = (pageH - margin * 3) / 2;
            const scale = Math.min(maxW / jpg.width, maxH / jpg.height);
            const dw = jpg.width * scale;
            const dh = jpg.height * scale;
            const slotTop = slot === 0 ? pageH - margin : pageH / 2 - margin / 2;
            page.drawImage(jpg, {
              x: (pageW - dw) / 2,
              y: slotTop - dh - (maxH - dh) / 2,
              width: dw,
              height: dh,
            });
          }
        }
      }

      const out = await pdfDoc.save();
      const blob = new Blob([new Uint8Array(out)], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = layout === "id_card" ? "id-card-a4.pdf" : "images-a4.pdf";
      a.click();
      URL.revokeObjectURL(url);
      setStatus(`Done! Created ${pdfDoc.getPageCount()}-page A4 PDF.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create PDF.");
    } finally {
      setBusy(false);
    }
  };

  const activeCopy = LAYOUT_COPY[layout];

  return (
    <div className="space-y-8">
      {showDynamicHeader && (
        <header className="space-y-2.5 max-w-3xl">
          <span className="inline-block rounded-full bg-purple-50 border border-purple-200 px-3 py-1 text-xs font-semibold text-purple-700">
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
        <div className="text-xs font-semibold text-slate-600">Choose A4 Page Layout</div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => switchLayout("single")}
            className={`m-chip ${layout === "single" ? "active" : ""}`}
          >
            1 Image per A4 Page (Documents / Bills)
          </button>
          <button
            type="button"
            onClick={() => switchLayout("id_card")}
            className={`m-chip ${layout === "id_card" ? "active" : ""}`}
          >
            2-Up Front &amp; Back on 1 Page (Aadhaar / PAN / DL)
          </button>
        </div>
      </div>

      <label className="block rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/80 p-6 sm:p-8 text-center cursor-pointer hover:border-purple-500 transition-colors">
        <Upload className="h-7 w-7 text-purple-600 mx-auto mb-2" />
        <span className="text-sm sm:text-base font-bold text-slate-800 block">
          Tap to Choose JPG or PNG Photos (up to {MAX_IMAGES})
        </span>
        <span className="text-xs text-slate-500 mt-1 block">
          {layout === "id_card"
            ? "Upload Front first, then Back — placed neatly on one A4 sheet"
            : "Fitted cleanly onto crisp A4 pages"}
        </span>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => addFiles(e.target.files)}
          className="hidden"
        />
      </label>

      {error && (
        <div className="flex items-start gap-2.5 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs sm:text-sm text-rose-800">
          <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {files.length > 0 && (
        <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
          {files.map((f, idx) => (
            <li
              key={`${f.name}-${idx}`}
              className="flex items-center justify-between gap-3 px-3.5 py-3 text-xs sm:text-sm"
            >
              <div className="min-w-0">
                <div className="font-semibold text-slate-800 truncate">
                  {idx + 1}. {f.name}
                </div>
                <div className="text-[11px] text-slate-400">
                  {(f.size / 1024).toFixed(0)} KB
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  aria-label="Move up"
                  onClick={() => moveFile(idx, -1)}
                  disabled={idx === 0}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Move down"
                  onClick={() => moveFile(idx, 1)}
                  disabled={idx === files.length - 1}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Remove image"
                  onClick={() => setFiles((prev) => prev.filter((_, i) => i !== idx))}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-rose-500 hover:bg-rose-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <button
        type="button"
        disabled={busy}
        onClick={handleCreatePdf}
        className="m-btn w-full sm:w-auto"
      >
        <Download className="h-4 w-4" />
        <span>{busy ? "Creating PDF..." : "Create & Download A4 PDF"}</span>
      </button>

      {status && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs sm:text-sm font-medium text-emerald-900">
          {status}
        </div>
      )}
      </div>
    </div>
  );
}
