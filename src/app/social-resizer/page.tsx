import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { SocialResizerTool } from "./SocialResizerTool";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Reels (9:16), LinkedIn Portrait (4:5) & YouTube Thumbnail Resizer",
  description:
    "Frame photos cleanly for Instagram Reels 9:16, LinkedIn 4:5 portrait posts, Square 1:1 carousels, or YouTube 16:9 thumbnails directly in your browser.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/social-resizer/`,
  },
};

export default function SocialResizerPage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is the best image size for LinkedIn posts on mobile?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A 4:5 vertical portrait (1080x1350 px) takes up more vertical screen space on the mobile LinkedIn feed than a horizontal or square image.",
        },
      },
      {
        "@type": "Question",
        name: "What size should Instagram Reels covers and Stories be?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Instagram Reels covers and Stories use a 9:16 vertical aspect ratio at 1080x1920 pixels.",
        },
      },
    ],
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <SeoJsonLd
        name="Reels, LinkedIn & YouTube Image Sizing"
        description="Frame photos cleanly for Instagram Reels 9:16, LinkedIn 4:5 portrait posts, Square 1:1 carousels, or YouTube 16:9 thumbnails."
        path="/social-resizer/"
      />

      <SocialResizerTool />

      <AdSlot slotId={SITE_CONFIG.adSlots.socialResizerBottom} format="horizontal" />

      <article className="m-card p-6 sm:p-8 space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">
          Why Aspect Ratio Matters for Mobile Reach
        </h2>
        <p className="text-sm text-slate-600">
          Over 80% of LinkedIn and Instagram browsing happens on smartphones. Using{" "}
          <strong>1080×1350 (4:5)</strong> on LinkedIn or <strong>1080×1920 (9:16)</strong> on
          Instagram Reels fills the mobile viewport cleanly without awkward black bars or cut-off
          headlines.
        </p>
      </article>
    </div>
  );
}
