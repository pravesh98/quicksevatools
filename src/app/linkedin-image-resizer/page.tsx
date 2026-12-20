import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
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
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10 space-y-10">
      <SeoJsonLd
        name="LinkedIn Portrait Image Resizer"
        description="Crop images to 4:5 (1080x1350) for LinkedIn mobile feed."
        path="/linkedin-image-resizer/"
      />
      <SocialResizerTool initialPreset="linkedin" />
      <AdSlot slotId={SITE_CONFIG.adSlots.socialResizerBottom} format="horizontal" />
    </div>
  );
}
