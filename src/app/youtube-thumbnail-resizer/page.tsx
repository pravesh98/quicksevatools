import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { SocialResizerTool } from "@/app/social-resizer/SocialResizerTool";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "YouTube Thumbnail Resizer (16:9 — 1280×720 px)",
  description:
    "Crop and export crisp 1280×720 px (16:9) thumbnails ready for YouTube Studio.",
  alternates: { canonical: `${SITE_CONFIG.domain}/youtube-thumbnail-resizer/` },
};

export default function YoutubeThumbnailPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10 space-y-10">
      <SeoJsonLd
        name="YouTube Thumbnail Resizer"
        description="Crop images to 16:9 (1280x720) for YouTube thumbnails."
        path="/youtube-thumbnail-resizer/"
      />
      <SocialResizerTool initialPreset="youtube" />
      <AdSlot slotId={SITE_CONFIG.adSlots.socialResizerBottom} format="horizontal" />
    </div>
  );
}
