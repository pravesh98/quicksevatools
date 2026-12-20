import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ToolGuideSection } from "@/components/ToolGuideSection";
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
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10 space-y-8">
      <SeoJsonLd
        name="YouTube Thumbnail Resizer"
        description="Crop images to 16:9 (1280x720) for YouTube thumbnails."
        path="/youtube-thumbnail-resizer/"
      />
      <SocialResizerTool initialPreset="youtube" />
      <AdSlot slotId={SITE_CONFIG.adSlots.socialResizerBottom} format="horizontal" />
      <ToolGuideSection
        title="YouTube Thumbnail Size Requirements"
        intro="YouTube recommends 1280 × 720 px (16:9 aspect ratio) in JPG or PNG under 2 MB."
        points={[
          { heading: "16:9 Widescreen Fit", text: "Eliminates sidebars and awkward cropping on YouTube Home and Suggested feeds." },
          { heading: "Fast Upload", text: "Exported JPGs stay well under YouTube's 2 MB thumbnail limit." },
        ]}
        faqs={[
          { q: "What is the standard YouTube thumbnail resolution?", a: "1280 × 720 pixels (16:9 aspect ratio)." },
        ]}
      />
    </div>
  );
}
