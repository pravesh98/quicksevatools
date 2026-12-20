import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ToolGuideSection } from "@/components/ToolGuideSection";
import { SocialResizerTool } from "@/app/social-resizer/SocialResizerTool";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "LinkedIn Portrait Post Image Resizer (4:5 — 1080×1350)",
  description:
    "Crop and export 4:5 (1080×1350 px) portrait images optimized for mobile LinkedIn feeds.",
  alternates: { canonical: `${SITE_CONFIG.domain}/linkedin-image-resizer/` },
};

export default function LinkedInResizerPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10 space-y-8">
      <SeoJsonLd
        name="LinkedIn Portrait Image Resizer"
        description="Crop images to 4:5 (1080x1350) for LinkedIn mobile feed."
        path="/linkedin-image-resizer/"
      />
      <SocialResizerTool initialPreset="linkedin" />
      <AdSlot slotId={SITE_CONFIG.adSlots.socialResizerBottom} format="horizontal" />
      <ToolGuideSection
        title="Why 4:5 Portrait Performs Better on LinkedIn"
        intro="A 4:5 vertical image (1080 × 1350 px) occupies more mobile screen height than square or landscape graphics."
        points={[
          { heading: "Higher Mobile Visibility", text: "Takes up ~25% more vertical feed real estate than a 1:1 square post." },
          { heading: "Zero Distorted Cropping", text: "Center-crops your image cleanly to 1080 × 1350 px." },
        ]}
        faqs={[
          { q: "What is the best LinkedIn post image size?", a: "1080 × 1350 px (4:5 portrait) for single-image mobile posts." },
        ]}
      />
    </div>
  );
}
