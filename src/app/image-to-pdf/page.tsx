import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ImageToPdfTool } from "./ImageToPdfTool";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Convert Photo to PDF Free Online — JPG, PNG & ID Card to A4 PDF",
  description:
    "Convert phone photos, JPG/PNG images, bills, or Aadhaar/PAN Front & Back onto a clean, print-ready A4 PDF free in seconds — zero server upload.",
  keywords: [
    "convert photo to pdf",
    "image to pdf free online",
    "jpg to pdf converter",
    "aadhaar front back pdf",
  ],
  alternates: {
    canonical: `${SITE_CONFIG.domain}/image-to-pdf/`,
  },
};

export default function ImageToPdfPage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I put Front and Back of my Aadhaar or PAN card on one PDF page?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Select the 2-Up Front & Back on 1 Page layout, upload the front photo first and the back photo second, and click Create & Download A4 PDF.",
        },
      },
      {
        "@type": "Question",
        name: "Can I reorder photos before generating the PDF?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Use the up and down arrows next to each image to arrange pages in the exact order you want.",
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
        name="Photos & ID Cards to A4 PDF"
        description="Convert JPG or PNG photos into a clean A4 PDF, or combine Front & Back ID card photos onto one page."
        path="/image-to-pdf/"
      />

      <ImageToPdfTool />

      <AdSlot slotId={SITE_CONFIG.adSlots.imageToPdfBottom} format="horizontal" />
    </div>
  );
}
