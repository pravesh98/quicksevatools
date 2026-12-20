import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { PdfToolsClient } from "./PdfToolsClient";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Combine, Split & Compress PDFs Online — Fast & Free",
  description:
    "Merge bank statements, rent agreements, or salary slips, extract specific PDF pages, or compress PDF size cleanly without sign-ups.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/pdf-tools/`,
  },
};

export default function PdfToolsPage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Can I reorder PDFs before combining them?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. After adding your PDF files, use the up and down arrows next to each file to arrange them in the exact order you want before downloading.",
        },
      },
      {
        "@type": "Question",
        name: "How do I extract only specific pages from a large PDF?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Switch to Extract Specific Pages, choose your PDF, enter page numbers like 1-3, 5, and download the smaller PDF immediately.",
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
        name="Combine, Split & Compress PDFs"
        description="Merge multiple PDFs, extract specific pages, or compress PDF size cleanly without sign-ups."
        path="/pdf-tools/"
      />

      <PdfToolsClient />

      <AdSlot slotId={SITE_CONFIG.adSlots.pdfToolsBottom} format="horizontal" />

      <article className="m-card p-6 sm:p-8 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">
          Clean PDFs for Loans, Visas &amp; HR Submissions
        </h2>
        <p className="text-sm text-slate-600">
          Whether you are combining monthly bank statements, attaching KYC documents, or extracting
          only the relevant pages from a long contract, every page keeps its original sharpness
          with zero watermarks.
        </p>
      </article>
    </div>
  );
}
