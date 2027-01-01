import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ToolGuideSection } from "@/components/ToolGuideSection";
import { ExamPhotoTool } from "@/app/exam-photo-resizer/ExamPhotoTool";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "UPSC Photo Resizer Online — 550×550 px (20 KB to 300 KB)",
  description:
    "Resize and compress passport photos to official UPSC Civil Services dimensions (550×550 px, 20–300 KB JPG).",
  alternates: { canonical: `${SITE_CONFIG.domain}/upsc-photo-resizer/` },
};

export default function UpscPhotoPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10 space-y-8">
      <SeoJsonLd
        name="UPSC Photo Resizer"
        description="Resize UPSC exam photos to 550x550 px and 20-300 KB JPG."
        path="/upsc-photo-resizer/"
      />
      <ExamPhotoTool initialPreset="upsc" />
      <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="text-xs sm:text-sm font-extrabold text-slate-900">
            Preparing for UPSC Civil Services?
          </div>
          <p className="text-xs text-slate-600">
            Browse UPSC CSE Prelims &amp; Mains previous year papers, official PDFs, and printable question papers.
          </p>
        </div>
        <Link
          href="/pyq/upsc/"
          className="shrink-0 min-h-[40px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
        >
          <span>Open UPSC PYQ Papers</span>
          <span>→</span>
        </Link>
      </div>
      <AdSlot slotId={SITE_CONFIG.adSlots.examPhotoBottom} format="horizontal" />
      <ToolGuideSection
        title="UPSC Photo Upload Guidelines"
        intro="UPSC OTR and Civil Services forms require a clear, front-facing square JPG photograph."
        points={[
          { heading: "Recommended Dimensions", text: "550×550 px (acceptable range is 350×350 px to 1000×1000 px) in JPG format." },
          { heading: "File Size Window", text: "Must be between 20 KB and 300 KB with 3/4th of the frame covering your face clearly." },
        ]}
        faqs={[
          { q: "Does UPSC accept PNG photos?", a: "No, UPSC portals require JPG/JPEG format, which this resizer exports automatically." },
        ]}
      />
    </div>
  );
}
