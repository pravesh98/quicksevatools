"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import { FilePlus2, Scissors, Download, Trash2, ArrowUp, ArrowDown, Upload } from "lucide-react";

export function PdfToolsClient() {
  const [mode, setMode] = useState<"merge" | "split">("merge");
  const [files, setFiles] = useState<File[]>([]);
  const [pageRange, setPageRange] = useState("1-2");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const pdfs = Array.from(list).filter((f) => f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf"));
    if (pdfs.length === 0) {
      setStatus("Please choose valid PDF files.");
      return;
    }
    setFiles((prev) => (mode === "split" ? [pdfs[0]] : [...prev, ...pdfs]));
    setStatus("");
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

  const handleMerge = async () => {
    if (files.length < 2) {
      setStatus("Please add at least 2 PDF files to combine.");
      return;
    }
    setBusy(true);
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
      const blob = new Blob([new Uint8Array(out)], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "combined-document.pdf";
      a.click();
      URL.revokeObjectURL(url);
      setStatus(`Done! Combined ${files.length} PDFs (${merged.getPageCount()} pages total).`);
    } catch (err) {
      setStatus(`Could not process PDF: ${err instanceof Error ? err.message : "Encrypted or invalid PDF"}`);
    } finally {
      setBusy(false);
    }
  };

  const handleSplit = async () => {
    if (files.length === 0) {
      setStatus("Please select a PDF file first.");
      return;
    }
    setBusy(true);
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
        setStatus(`No matching pages found. Your PDF has ${total} page(s).`);
        setBusy(false);
        return;
      }

      const outDoc = await PDFDocument.create();
      const copied = await outDoc.copyPages(src, Array.from(indices).sort((x, y) => x - y));
      copied.forEach((p) => outDoc.addPage(p));
      const outBytes = await outDoc.save({ useObjectStreams: true });
      const blob = new Blob([new Uint8Array(outBytes)], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `extracted-${files[0].name}`;
      a.click();
      URL.revokeObjectURL(url);
      setStatus(`Done! Extracted ${indices.size} page(s) out of ${total}.`);
    } catch (err) {
      setStatus(`Could not split PDF: ${err instanceof Error ? err.message : "Encrypted or invalid PDF"}`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="m-card p-5 sm:p-7 space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setMode("merge");
            setStatus("");
          }}
          className={`m-chip gap-2 ${mode === "merge" ? "active" : ""}`}
        >
          <FilePlus2 className="h-4 w-4" />
          <span>Combine Multiple PDFs</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("split");
            setStatus("");
            setFiles((prev) => prev.slice(0, 1));
          }}
          className={`m-chip gap-2 ${mode === "split" ? "active" : ""}`}
        >
          <Scissors className="h-4 w-4" />
          <span>Extract Specific Pages</span>
        </button>
      </div>

      {/* Materialize-friendly Touch Upload Zone */}
      <label className="block rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/80 p-6 sm:p-8 text-center cursor-pointer hover:border-sky-500 transition-colors">
        <Upload className="h-7 w-7 text-sky-600 mx-auto mb-2" />
        <span className="text-sm sm:text-base font-bold text-slate-800 block">
          {mode === "merge" ? "Tap to Choose PDF Files (2 or more)" : "Tap to Choose 1 PDF File"}
        </span>
        <span className="text-xs text-slate-500 mt-1 block">
          Everything stays on your phone or laptop—nothing is uploaded
        </span>
        <input
          type="file"
          accept="application/pdf,.pdf"
          multiple={mode === "merge"}
          onChange={(e) => addFiles(e.target.files)}
          className="hidden"
        />
      </label>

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
                  <div className="text-[11px] text-slate-400">
                    {(f.size / 1024).toFixed(0)} KB
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {mode === "merge" && (
                    <>
                      <button
                        type="button"
                        aria-label="Move up"
                        onClick={() => moveFile(idx, -1)}
                        disabled={idx === 0}
                        className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                      >
                        <ArrowUp className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Move down"
                        onClick={() => moveFile(idx, 1)}
                        disabled={idx === files.length - 1}
                        className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                      >
                        <ArrowDown className="h-4 w-4" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    aria-label="Remove file"
                    onClick={() => setFiles((prev) => prev.filter((_, i) => i !== idx))}
                    className="p-2 rounded-lg text-rose-500 hover:bg-rose-50"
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
        onClick={mode === "merge" ? handleMerge : handleSplit}
        className="m-btn w-full sm:w-auto"
      >
        <Download className="h-4 w-4" />
        <span>
          {busy
            ? "Processing on your device..."
            : mode === "merge"
              ? "Combine & Download PDF"
              : "Extract Pages & Download PDF"}
        </span>
      </button>

      {status && (
        <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-xs sm:text-sm font-medium text-slate-700">
          {status}
        </div>
      )}
    </div>
  );
}
