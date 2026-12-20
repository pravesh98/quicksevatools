import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ToolGuideSection } from "@/components/ToolGuideSection";
import { ExamPhotoTool } from "@/app/exam-photo-resizer/ExamPhotoTool";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Indian Passport Photo Resizer — 35×45 mm White Background",
  description:
    "Format photos to official 35×45 mm Indian Passport dimensions with crisp white background.",
  alternates: { canonical: `${SITE_CONFIG.domain}/passport-photo-resizer/` },
};

export default function PassportPhotoPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10 space-y-8">
      <SeoJsonLd
        name="Indian Passport Photo Resizer"
        description="Format photos to 35x45 mm Indian Passport dimensions."
        path="/passport-photo-resizer/"
      />
      <ExamPhotoTool initialPreset="passport" />
      <AdSlot slotId={SITE_CONFIG.adSlots.examPhotoBottom} format="horizontal" />
      <ToolGuideSection
        title="Indian Passport & Visa Photo Checklist"
        intro="Formats your portrait to standard 35 × 45 mm (413 × 531 px) proportions."
        points={[
          { heading: "Neutral Expression", text: "Look straight at the camera with both ears visible and no harsh shadows." },
          { heading: "Plain White Background", text: "Avoid patterned walls or dark backgrounds for Passport Seva and visa uploads." },
        ]}
        faqs={[
          { q: "What dimensions are 35×45 mm at 300 DPI?", a: "35 × 45 mm equals 413 × 531 pixels at 300 DPI." },
        ]}
      />
    </div>
  );
}
