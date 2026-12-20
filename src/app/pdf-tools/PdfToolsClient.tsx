"use client";

import { useState, useRef } from "react";
import { PDFDocument } from "pdf-lib";
import { FilePlus2, Scissors, Minimize2, Download, Trash2, ArrowUp, ArrowDown, Upload, AlertCircle } from "lucide-react";

const MAX_FILE_MB = 25;
const MAX_TOTAL_MB = 50;
const MAX_FILE_BYTES = MAX_FILE_MB * 1024 * 1024;
const MAX_TOTAL_BYTES = MAX_TOTAL_MB * 1024 * 1024;

function formatSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

const MODE_COPY = {
  merge: {
    badge: "Merge PDFs",
    title: "Combine Multiple PDFs Into One",
    desc: "Need to combine 6 months of salary slips for a home loan or merge your rent agreement with ID proof? Arrange them in order and download one clean PDF.",
  },
  split: {
    badge: "Split / Extract Pages",
    title: "Extract Specific Pages From a PDF",
    desc: "Pull out only the exact pages you need (like 1-3, 5) from a bulky bank statement or long contract without watermarks.",
  },
  compress: {
    badge: "Compress PDF",
    title: "Reduce PDF File Size Cleanly",
    desc: "Trim unused PDF bloat and metadata before uploading documents to government, HR, or loan portals while keeping text sharp.",
  },
} as const;

export function PdfToolsClient({
  initialMode = "merge",
  showDynamicHeader = true,
}: {
  initialMode?: "merge" | "split" | "compress";
  showDynamicHeader?: boolean;
}) {
  const [mode, setMode] = useState<"merge" | "split" | "compress">(initialMode);
  const [files, setFiles] = useState<File[]>([]);
  const [pageRange, setPageRange] = useState("1-2");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    setError("");
    setStatus("");

    const incoming = Array.from(list).filter(
      (f) => f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf")
    );
    if (incoming.length === 0) {
      setError("Please select valid PDF files.");
      return;
    }

    const oversized = incoming.find((f) => f.size > MAX_FILE_BYTES);
    if (oversized) {
      setError(`"${oversized.name}" is ${formatSize(oversized.size)}. Maximum allowed size is ${MAX_FILE_MB} MB per file.`);
      return;
    }

    if (mode !== "merge") {
      setFiles([incoming[0]]);
      return;
    }

    const nextFiles = [...files, ...incoming];
    const totalBytes = nextFiles.reduce((sum, f) => sum + f.size, 0);
    if (totalBytes > MAX_TOTAL_BYTES) {
      setError(`Total size exceeds ${MAX_TOTAL_MB} MB. Please remove a file or use smaller PDFs.`);
      return;
    }
    setFiles(nextFiles);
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

  const triggerDownload = (bytes: Uint8Array, filename: string) => {
    const blob = new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleMerge = async () => {
    if (files.length < 2) {
      setError("Please add at least 2 PDF files to combine.");
      return;
    }
    setBusy(true);
    setError("");
    setStatus("");
    try {
      const merged = await PDFDocument.create();
      for (const f of files) {
        const bytes = await f.arrayBuffer();
        const doc = await PDFDocument.load(bytes);
        const copied = await merged.copyPages(doc, doc.getPageIndices());
        copied.forEach((p) => merged.addPage(p));
      }
      const out = await merged.save({ useObjectStreams: true });
      triggerDownload(out, "combined-document.pdf");
      setStatus(`Done! Combined ${files.length} PDFs (${merged.getPageCount()} pages, ${formatSize(out.length)}).`);
    } catch (err) {
      setError(`Could not process PDF: ${err instanceof Error ? err.message : "Encrypted or invalid PDF"}`);
    } finally {
      setBusy(false);
    }
  };

  const handleSplit = async () => {
    if (files.length === 0) {
      setError("Please select a PDF file first.");
      return;
    }
    setBusy(true);
    setError("");
    setStatus("");
    try {
      const bytes = await files[0].arrayBuffer();
      const src = await PDFDocument.load(bytes);
      const total = src.getPageCount();
      const indices = new Set<number>();

      for (const part of pageRange.split(",")) {
        const p = part.trim();
        if (p.includes("-")) {
          const [a, b] = p.split("-").map((n) => parseInt(n.trim(), 10));
          if (!isNaN(a) && !isNaN(b)) {
            for (let i = Math.max(1, a); i <= Math.min(total, b); i++) indices.add(i - 1);
          }
        } else {
          const n = parseInt(p, 10);
          if (!isNaN(n) && n >= 1 && n <= total) indices.add(n - 1);
        }
      }

      if (indices.size === 0) {
        setError(`No matching pages found. Your PDF has ${total} page(s).`);
        setBusy(false);
        return;
      }

      const outDoc = await PDFDocument.create();
      const copied = await outDoc.copyPages(src, Array.from(indices).sort((x, y) => x - y));
      copied.forEach((p) => outDoc.addPage(p));
      const outBytes = await outDoc.save({ useObjectStreams: true });
      triggerDownload(outBytes, `extracted-${files[0].name}`);
      setStatus(`Done! Extracted ${indices.size} page(s) out of ${total} (${formatSize(outBytes.length)}).`);
    } catch (err) {
      setError(`Could not split PDF: ${err instanceof Error ? err.message : "Encrypted or invalid PDF"}`);
    } finally {
      setBusy(false);
    }
  };

  const handleCompress = async () => {
    if (files.length === 0) {
      setError("Please select a PDF file to compress.");
      return;
    }
    setBusy(true);
    setError("");
    setStatus("");
    try {
      const file = files[0];
      const origBytes = await file.arrayBuffer();
      const src = await PDFDocument.load(origBytes);
      const clean = await PDFDocument.create();

      // Copy pages into a fresh document to strip edit history & unused objects
      const copied = await clean.copyPages(src, src.getPageIndices());
      copied.forEach((p) => clean.addPage(p));

      clean.setTitle("");
      clean.setAuthor("");
      clean.setSubject("");
      clean.setKeywords([]);
      clean.setProducer("");
      clean.setCreator("");

      const outBytes = await clean.save({ useObjectStreams: true, addDefaultPage: false });
      const savedPct = Math.round(((file.size - outBytes.length) / file.size) * 100);

      if (outBytes.length >= file.size) {
        triggerDownload(new Uint8Array(origBytes), `compressed-${file.name}`);
        setStatus(
          `Your PDF (${formatSize(file.size)}) is already tightly compressed (likely image-based scans). Original kept to preserve quality.`
        );
      } else {
        triggerDownload(outBytes, `compressed-${file.name}`);
        setStatus(
          `Compressed from ${formatSize(file.size)} to ${formatSize(outBytes.length)} (${savedPct}% smaller) with full text sharpness.`
        );
      }
    } catch (err) {
      setError(`Could not compress PDF: ${err instanceof Error ? err.message : "Encrypted or invalid PDF"}`);
    } finally {
      setBusy(false);
    }
  };

  const switchMode = (next: "merge" | "split" | "compress") => {
    setMode(next);
    setFiles([]);
    setStatus("");
    setError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const activeCopy = MODE_COPY[mode];

  return (
    <div className="space-y-8">
      {showDynamicHeader && (
        <header className="space-y-2.5 max-w-3xl">
          <span className="inline-block rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-700">
            {activeCopy.badge}
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
            {activeCopy.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {activeCopy.desc}
          </p>
        </header>
      )}

      <div className="m-card p-5 sm:p-7 space-y-6">
      {/* Mode Switcher (Clean Single Row on Mobile) */}
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => switchMode("merge")}
          className={`m-chip !px-2 gap-1.5 ${mode === "merge" ? "active" : ""}`}
        >
          <FilePlus2 className="h-4 w-4 shrink-0" />
          <span>Merge</span>
        </button>
        <button
          type="button"
          onClick={() => switchMode("split")}
          className={`m-chip !px-2 gap-1.5 ${mode === "split" ? "active" : ""}`}
        >
          <Scissors className="h-4 w-4 shrink-0" />
          <span>Split</span>
        </button>
        <button
          type="button"
          onClick={() => switchMode("compress")}
          className={`m-chip !px-2 gap-1.5 ${mode === "compress" ? "active" : ""}`}
        >
          <Minimize2 className="h-4 w-4 shrink-0" />
          <span>Compress</span>
        </button>
      </div>

      {/* Materialize-friendly Touch Upload Zone */}
      <label className="block rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/80 p-6 sm:p-8 text-center cursor-pointer hover:border-purple-500 transition-colors">
        <Upload className="h-7 w-7 text-purple-600 mx-auto mb-2" />
        <span className="text-sm sm:text-base font-bold text-slate-800 block">
          {mode === "merge"
            ? "Tap to Choose PDF Files (2 or more)"
            : mode === "split"
              ? "Tap to Choose 1 PDF File to Split"
              : "Tap to Choose 1 PDF File to Compress"}
        </span>
        <span className="text-xs text-slate-500 mt-1 block">
          Max {MAX_FILE_MB} MB per file{mode === "merge" ? ` (${MAX_TOTAL_MB} MB total)` : ""} •{" "}
          {mode === "merge" ? "Reorder or remove before downloading" : "Keeps text & scans crisp"}
        </span>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf,.pdf"
          multiple={mode === "merge"}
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

      {/* Selected Files List */}
      {files.length > 0 && (
        <div className="space-y-2">
          <div className="text-xs font-semibold text-slate-600">
            Selected Files ({files.length})
          </div>
          <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
            {files.map((f, idx) => (
              <li
                key={`${f.name}-${idx}`}
                className="flex items-center justify-between gap-3 px-3.5 py-3 text-xs sm:text-sm"
              >
                <div className="min-w-0">
                  <div className="font-semibold text-slate-800 truncate">{f.name}</div>
                  <div className="text-[11px] text-slate-400">{formatSize(f.size)}</div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {mode === "merge" && (
                    <>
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
                    </>
                  )}
                  <button
                    type="button"
                    aria-label="Remove file"
                    onClick={() => setFiles((prev) => prev.filter((_, i) => i !== idx))}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-rose-500 hover:bg-rose-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Split Page Range Input (Materialize CSS) */}
      {mode === "split" && (
        <div className="max-w-sm">
          <div className="m-input-field">
            <input
              id="pageRange"
              type="text"
              value={pageRange}
              onChange={(e) => setPageRange(e.target.value)}
              placeholder="e.g. 1-3, 5"
            />
            <label htmlFor="pageRange">Pages to Keep (e.g. 1-3, 5)</label>
            <span className="m-helper-text">Separate single pages or ranges with commas</span>
          </div>
        </div>
      )}

      <button
        type="button"
        disabled={busy}
        onClick={
          mode === "merge" ? handleMerge : mode === "split" ? handleSplit : handleCompress
        }
        className="m-btn w-full sm:w-auto"
      >
        <Download className="h-4 w-4" />
        <span>
          {busy
            ? "Preparing PDF..."
            : mode === "merge"
              ? "Combine & Download PDF"
              : mode === "split"
                ? "Extract Pages & Download PDF"
                : "Compress & Download PDF"}
        </span>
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
