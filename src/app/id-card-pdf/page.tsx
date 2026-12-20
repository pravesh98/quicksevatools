import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ToolGuideSection } from "@/components/ToolGuideSection";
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
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10 space-y-8">
      <SeoJsonLd
        name="Aadhaar & PAN Front-Back to A4 PDF"
        description="Combine Front and Back of an ID card onto a single A4 PDF page."
        path="/id-card-pdf/"
      />
      <ImageToPdfTool initialLayout="id_card" />
      <AdSlot slotId={SITE_CONFIG.adSlots.imageToPdfBottom} format="horizontal" />
      <ToolGuideSection
        title="How to Put Front & Back of Any ID Card on 1 Page"
        intro="Perfect for bank KYC, rent agreements, HR onboarding, and visa printouts."
        points={[
          { heading: "2-Up A4 Alignment", text: "Automatically centers the front photo in the top half and back photo in the bottom half of an A4 sheet." },
          { heading: "Works with Phone Photos", text: "Supports JPG, PNG, and WebP photos straight from your phone gallery." },
        ]}
        faqs={[
          { q: "Which photo should I upload first?", a: "Upload the Front side first and Back side second (or use the up/down arrows to swap them)." },
        ]}
      />
    </div>
  );
}
