import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ExamPhotoTool } from "@/app/exam-photo-resizer/ExamPhotoTool";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "SSC Photo & Signature Resizer — 3.5×4.5 cm Under 50 KB / 20 KB",
  description:
    "Resize SSC CGL, CHSL, and MTS photos under 50 KB and signatures under 20 KB cleanly in one tap.",
  alternates: { canonical: `${SITE_CONFIG.domain}/ssc-photo-resizer/` },
};

export default function SscPhotoPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10 space-y-10">
      <SeoJsonLd
        name="SSC Photo & Signature Resizer"
        description="Resize SSC photos under 50 KB and signatures under 20 KB."
        path="/ssc-photo-resizer/"
      />
      <ExamPhotoTool initialPreset="ssc" />
      <AdSlot slotId={SITE_CONFIG.adSlots.examPhotoBottom} format="horizontal" />
    </div>
  );
}
