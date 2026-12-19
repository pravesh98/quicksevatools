import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { PdfToolsClient } from "./PdfToolsClient";

export const metadata: Metadata = {
  title: "Private PDF Merge & Split Online — Free, Zero Server Upload",
  description:
    "Merge multiple PDFs or extract specific pages 100% locally inside your browser. Fast, free, and completely private—your documents are never uploaded.",
};

export default function PdfToolsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
          Private PDF Merge &amp; Split (Browser-Only)
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Combine bank statements, rent agreements, or ID proofs without uploading sensitive PDFs to any server.
        </p>
      </div>

      <AdSlot slotId="5555555555" format="horizontal" />
      <PdfToolsClient />

      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2 text-sm text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">Why Local PDF Processing Matters</h2>
        <p>
          Most online PDF tools upload your Aadhaar, PAN, salary slips, or lease agreements to remote servers.
          QuickSevaTools processes every PDF byte directly in your device memory.
        </p>
      </section>
    </div>
  );
}
