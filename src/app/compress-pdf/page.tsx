import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ToolGuideSection } from "@/components/ToolGuideSection";
import { PdfToolsClient } from "@/app/pdf-tools/PdfToolsClient";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Compress PDF Online Free — Reduce PDF Size Cleanly",
  description:
    "Shrink bloated PDF files and strip unused metadata before uploading to government, HR, or loan portals.",
  alternates: { canonical: `${SITE_CONFIG.domain}/compress-pdf/` },
};

export default function CompressPdfPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10 space-y-8">
      <SeoJsonLd
        name="Compress PDF Size"
        description="Reduce PDF file size while keeping text vector-sharp."
        path="/compress-pdf/"
      />
      <PdfToolsClient initialMode="compress" />
      <AdSlot slotId={SITE_CONFIG.adSlots.pdfToolsBottom} format="horizontal" />
      <ToolGuideSection
        title="How PDF Compression Works Here"
        intro="Rebuilds your PDF structure cleanly, removes incremental edit history and unused metadata, and keeps text vector-sharp."
        points={[
          { heading: "Zero Blurry Text", text: "Unlike aggressive image-rasterizers, vector fonts and lines stay 100% crisp for printing." },
          { heading: "Already-Compact Check", text: "If your PDF is already at minimum size, we keep the original so quality is never degraded." },
        ]}
        faqs={[
          { q: "Why didn't a scanned image PDF shrink much?", a: "PDFs made of already-compressed JPEG scans have very little extra metadata; text-heavy Word/bank PDFs shrink the most." },
        ]}
      />
    </div>
  );
}
