import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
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
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10 space-y-10">
      <SeoJsonLd
        name="Instagram Reels Image Resizer"
        description="Crop images to 9:16 (1080x1920) for Instagram Reels and Stories."
        path="/reels-image-resizer/"
      />
      <SocialResizerTool initialPreset="reels" />
      <AdSlot slotId={SITE_CONFIG.adSlots.socialResizerBottom} format="horizontal" />
    </div>
  );
}
