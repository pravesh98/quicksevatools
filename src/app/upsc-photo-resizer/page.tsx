import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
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
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10 space-y-10">
      <SeoJsonLd
        name="UPSC Photo Resizer"
        description="Resize UPSC exam photos to 550x550 px and 20-300 KB JPG."
        path="/upsc-photo-resizer/"
      />
      <ExamPhotoTool initialPreset="upsc" />
      <AdSlot slotId={SITE_CONFIG.adSlots.examPhotoBottom} format="horizontal" />
    </div>
  );
}
