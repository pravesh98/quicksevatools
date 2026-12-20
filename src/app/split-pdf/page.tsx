import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ToolGuideSection } from "@/components/ToolGuideSection";
import { PdfToolsClient } from "@/app/pdf-tools/PdfToolsClient";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Split PDF & Extract Specific Pages Online Free",
  description:
    "Extract exact pages (like 1-3, 5) from large bank statements, contracts, or marksheets into a smaller PDF.",
  alternates: { canonical: `${SITE_CONFIG.domain}/split-pdf/` },
};

export default function SplitPdfPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10 space-y-8">
      <SeoJsonLd
        name="Split PDF & Extract Pages"
        description="Extract specific page ranges from any PDF cleanly without watermarks."
        path="/split-pdf/"
      />
      <PdfToolsClient initialMode="split" />
      <AdSlot slotId={SITE_CONFIG.adSlots.pdfToolsBottom} format="horizontal" />
      <ToolGuideSection
        title="How to Extract Specific PDF Pages"
        intro="Upload any PDF up to 25 MB, type the page numbers or ranges you want (e.g. 1-3, 5), and download only those pages."
        points={[
          { heading: "Custom Ranges", text: "Combine single pages and ranges like 1, 3-6, 10 in one step." },
          { heading: "Great for Bank Statements", text: "Share only the relevant month or summary page instead of a 40-page statement." },
        ]}
        faqs={[
          { q: "How should I format page numbers?", a: "Use commas for single pages and hyphens for ranges, for example: 1-3, 5, 8-10." },
          { q: "Does splitting reduce text quality?", a: "No. Pages are copied directly without re-rendering." },
        ]}
      />
    </div>
  );
}
