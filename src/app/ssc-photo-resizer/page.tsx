import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ToolGuideSection } from "@/components/ToolGuideSection";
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
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10 space-y-8">
      <SeoJsonLd
        name="SSC Photo & Signature Resizer"
        description="Resize SSC photos under 50 KB and signatures under 20 KB."
        path="/ssc-photo-resizer/"
      />
      <ExamPhotoTool initialPreset="ssc" />
      <AdSlot slotId={SITE_CONFIG.adSlots.examPhotoBottom} format="horizontal" />
      <ToolGuideSection
        title="SSC CGL / CHSL / MTS Photo & Signature Rules"
        intro="Switch between SSC Photo and SSC Signature presets above to match exact portal KB limits."
        points={[
          { heading: "SSC Photograph", text: "3.5 × 4.5 cm (413 × 531 px) JPG between 20 KB and 50 KB without caps or spectacles." },
          { heading: "SSC Signature", text: "4.0 × 2.0 cm horizontal JPG between 10 KB and 20 KB on clean white paper." },
        ]}
        faqs={[
          { q: "Will my signature get stretched?", a: "No. Signature mode uses contain-fit on a white canvas so your signature proportions stay natural." },
        ]}
      />
    </div>
  );
}
