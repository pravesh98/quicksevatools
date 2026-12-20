import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ToolGuideSection } from "@/components/ToolGuideSection";
import { SocialResizerTool } from "@/app/social-resizer/SocialResizerTool";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Instagram Reels & Story Image Resizer (9:16 — 1080×1920)",
  description:
    "Crop and export vertical 9:16 (1080×1920 px) images for Instagram Reels covers and Stories.",
  alternates: { canonical: `${SITE_CONFIG.domain}/reels-image-resizer/` },
};

export default function ReelsResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10 space-y-8">
      <SeoJsonLd
        name="Instagram Reels Image Resizer"
        description="Crop images to 9:16 (1080x1920) for Instagram Reels and Stories."
        path="/reels-image-resizer/"
      />
      <SocialResizerTool initialPreset="reels" />
      <AdSlot slotId={SITE_CONFIG.adSlots.socialResizerBottom} format="horizontal" />
      <ToolGuideSection
        title="Instagram Reels & Story Cover Tips"
        intro="Export vertical 9:16 (1080 × 1920 px) images that fit full-screen without black borders."
        points={[
          { heading: "Keep Text Centered", text: "Keep important headlines inside the middle 1080 × 1080 safe zone so profile grids don't crop them." },
          { heading: "Crisp 90% Quality", text: "High-resolution export keeps text sharp even after Instagram compression." },
        ]}
        faqs={[
          { q: "What is the exact pixel size for Reels covers?", a: "1080 × 1920 pixels (9:16 aspect ratio)." },
        ]}
      />
    </div>
  );
}
