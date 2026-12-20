import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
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
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10 space-y-10">
      <SeoJsonLd
        name="Merge PDF Files Online"
        description="Combine multiple PDFs in custom order cleanly without watermarks."
        path="/merge-pdf/"
      />
      <PdfToolsClient initialMode="merge" />
      <AdSlot slotId={SITE_CONFIG.adSlots.pdfToolsBottom} format="horizontal" />
    </div>
  );
}
