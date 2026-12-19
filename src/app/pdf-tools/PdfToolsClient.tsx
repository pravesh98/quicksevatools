"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import { FilePlus2, Scissors, Download, Trash2 } from "lucide-react";

export function PdfToolsClient() {
  const [mode, setMode] = useState<"merge" | "split">("merge");
  const [files, setFiles] = useState<File[]>([]);
  const [pageRange, setPageRange] = useState("1-2");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const handleMerge = async () => {
    if (files.length < 2) {
      setStatus("Please select at least 2 PDF files to merge.");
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
      a.download = "merged-quicksevatools.pdf";
      a.click();
      URL.revokeObjectURL(url);
      setStatus(`Merged ${files.length} PDFs (${merged.getPageCount()} pages total).`);
    } catch (err) {
      setStatus(`Error: ${err instanceof Error ? err.message : "Could not process PDF"}`);
    } finally {
      setBusy(false);
    }
  };

  const handleSplit = async () => {
    if (files.length === 0) {
      setStatus("Please select a PDF file.");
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
        setStatus(`No valid pages found. Document has ${total} pages.`);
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
      setStatus(`Extracted ${indices.size} page(s) out of ${total}.`);
    } catch (err) {
      setStatus(`Error: ${err instanceof Error ? err.message : "Could not split PDF"}`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-6">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => { setMode("merge"); setStatus(""); }}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold cursor-pointer ${
            mode === "merge" ? "bg-sky-600 text-white" : "bg-slate-100 text-slate-700"
          }`}
        >
          <FilePlus2 className="h-4 w-4" />
          Merge PDFs
        </button>
        <button
          type="button"
          onClick={() => { setMode("split"); setStatus(""); }}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold cursor-pointer ${
            mode === "split" ? "bg-sky-600 text-white" : "bg-slate-100 text-slate-700"
          }`}
        >
          <Scissors className="h-4 w-4" />
          Split / Extract Pages
        </button>
      </div>

      <label className="block rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center cursor-pointer hover:border-sky-400">
        <span className="text-sm font-semibold text-slate-700 block">
          {mode === "merge" ? "Click to select 2 or more PDF files" : "Click to select a PDF file"}
        </span>
        <span className="text-xs text-slate-500 mt-1 block">Processed 100% locally — zero server upload</span>
        <input
          type="file"
          accept="application/pdf"
          multiple={mode === "merge"}
          onChange={(e) => setFiles(Array.from(e.target.files || []))}
          className="hidden"
        />
      </label>

      {files.length > 0 && (
        <ul className="space-y-2 text-sm">
          {files.map((f, idx) => (
            <li key={`${f.name}-${idx}`} className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2">
              <span className="truncate font-medium text-slate-800">{f.name} ({Math.round(f.size / 1024)} KB)</span>
              <button
                type="button"
                onClick={() => setFiles(files.filter((_, i) => i !== idx))}
                className="text-slate-400 hover:text-rose-600 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {mode === "split" && (
        <label className="block space-y-1 text-sm max-w-xs">
          <span className="text-xs font-semibold text-slate-600">Pages to Extract (e.g. 1-3, 5)</span>
          <input
            value={pageRange}
            onChange={(e) => setPageRange(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
          />
        </label>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          disabled={busy || files.length === 0}
          onClick={mode === "merge" ? handleMerge : handleSplit}
          className="inline-flex items-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-50 px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
        >
          <Download className="h-4 w-4" />
          <span>{busy ? "Processing..." : mode === "merge" ? "Merge & Download PDF" : "Extract & Download PDF"}</span>
        </button>
        {status && <span className="text-xs font-medium text-slate-600">{status}</span>}
      </div>
    </div>
  );
}
