import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { ExamPhotoTool } from "./ExamPhotoTool";

export const metadata: Metadata = {
  title: "UPSC, SSC, Passport & PAN Photo Resizer (Exact KB Compressor)",
  description:
    "Resize and compress photos and signatures to exact pixel dimensions and KB limits for UPSC, SSC, Indian Passport, and PAN card applications.",
};

export default function ExamPhotoPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
          Exam &amp; Passport Photo Resizer (Exact KB)
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Instant presets for UPSC, SSC, Indian Passport, and PAN Card with automatic KB compression.
        </p>
      </div>

      <AdSlot slotId="6666666666" format="horizontal" />
      <ExamPhotoTool />

      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2 text-sm text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">Supported Indian Portal Presets</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>SSC Photo &amp; Signature:</strong> 3.5×4.5 cm (under 50 KB) and Signature (under 20 KB).</li>
          <li><strong>UPSC Civil Services:</strong> 550×550 px (20 KB – 300 KB).</li>
          <li><strong>Indian Passport / PAN:</strong> Official aspect ratios with clean white background padding.</li>
        </ul>
      </section>
    </div>
  );
}
