import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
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
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10 space-y-10">
      <SeoJsonLd
        name="Split PDF & Extract Pages"
        description="Extract specific page ranges from any PDF cleanly without watermarks."
        path="/split-pdf/"
      />
      <PdfToolsClient initialMode="split" />
      <AdSlot slotId={SITE_CONFIG.adSlots.pdfToolsBottom} format="horizontal" />
    </div>
  );
}
