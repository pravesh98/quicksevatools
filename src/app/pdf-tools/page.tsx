import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { PdfToolsClient } from "./PdfToolsClient";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Combine or Split Personal PDFs Privately — Zero Server Upload",
  description:
    "Merge bank statements, rent agreements, or salary slips—or extract specific PDF pages—100% locally on your phone or laptop without uploading personal files.",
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
        name: "Are my bank statements or Aadhaar PDFs uploaded to a server?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Your PDF files are read and combined purely inside your browser memory using pdf-lib. Nothing leaves your device.",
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

      <header className="space-y-2.5 max-w-3xl">
        <span className="inline-block rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-700">
          Zero Upload • Runs Locally
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
          Combine or Split Personal PDFs Privately
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Need to combine 6 months of salary slips for a home loan, merge your rent agreement with
          ID proof, or pull out just two pages from a bulky statement? Do it right here on your own
          device without sending sensitive documents to any online server.
        </p>
      </header>

      <AdSlot slotId="5555555555" format="horizontal" />

      <PdfToolsClient />

      <article className="m-card p-6 sm:p-8 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">
          When Keeping PDFs Offline Actually Matters
        </h2>
        <p className="text-sm text-slate-600">
          Most free PDF websites upload your Aadhaar, PAN, salary slips, and bank statements to
          remote cloud servers to process them. Here, every page is merged or extracted directly
          inside your browser tab—so even if you turn off your internet after loading this page, it
          still works.
        </p>
      </article>
    </div>
  );
}
