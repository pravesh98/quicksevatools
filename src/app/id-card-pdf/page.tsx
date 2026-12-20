import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ImageToPdfTool } from "@/app/image-to-pdf/ImageToPdfTool";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Aadhaar & PAN Front-Back on 1 A4 PDF Page Free",
  description:
    "Place Front and Back of your Aadhaar, PAN, Voter ID, or Driving License cleanly onto one A4 PDF sheet.",
  alternates: { canonical: `${SITE_CONFIG.domain}/id-card-pdf/` },
};

export default function IdCardPdfPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10 space-y-10">
      <SeoJsonLd
        name="Aadhaar & PAN Front-Back to A4 PDF"
        description="Combine Front and Back of an ID card onto a single A4 PDF page."
        path="/id-card-pdf/"
      />
      <ImageToPdfTool initialLayout="id_card" />
      <AdSlot slotId={SITE_CONFIG.adSlots.imageToPdfBottom} format="horizontal" />
    </div>
  );
}
