import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ToolGuideSection } from "@/components/ToolGuideSection";
import { PdfToolsClient } from "@/app/pdf-tools/PdfToolsClient";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Merge PDF Files Online Free — Combine PDFs in Order",
  description:
    "Combine bank statements, salary slips, rent agreements, or KYC documents into one clean PDF without watermarks.",
  alternates: { canonical: `${SITE_CONFIG.domain}/merge-pdf/` },
};

export default function MergePdfPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10 space-y-8">
      <SeoJsonLd
        name="Merge PDF Files Online"
        description="Combine multiple PDFs in custom order cleanly without watermarks."
        path="/merge-pdf/"
      />
      <PdfToolsClient initialMode="merge" />
      <AdSlot slotId={SITE_CONFIG.adSlots.pdfToolsBottom} format="horizontal" />
      <ToolGuideSection
        title="How to Combine PDFs Cleanly"
        intro="Select 2 or more PDF files, arrange them with the up/down arrows, and download a single combined PDF."
        points={[
          { heading: "Lossless Page Order", text: "Every page keeps its original text sharpness and scan clarity with zero watermarks." },
          { heading: "Safe File Limits", text: "Supports up to 25 MB per file (50 MB total) so mobile browsers stay fast." },
        ]}
        faqs={[
          { q: "Can I reorder PDFs before merging?", a: "Yes, use the up and down arrows next to each file before clicking Combine & Download PDF." },
          { q: "Are watermarks added to the merged PDF?", a: "No. Your combined PDF has zero watermarks." },
        ]}
      />
    </div>
  );
}
