import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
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
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10 space-y-10">
      <SeoJsonLd
        name="Compress PDF Size"
        description="Reduce PDF file size while keeping text vector-sharp."
        path="/compress-pdf/"
      />
      <PdfToolsClient initialMode="compress" />
      <AdSlot slotId={SITE_CONFIG.adSlots.pdfToolsBottom} format="horizontal" />
    </div>
  );
}
