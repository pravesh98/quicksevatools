import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ExamPhotoTool } from "./ExamPhotoTool";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "UPSC, SSC, Indian Passport & PAN Photo Resizer (Exact KB)",
  description:
    "Prepare your passport photo or signature to exact pixel dimensions and KB limits for UPSC, SSC, Indian Passport, and PAN Card applications—privately on your phone.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/exam-photo-resizer/`,
  },
};

export default function ExamPhotoPage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What photo size does SSC require for online forms?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "SSC typically requires a 3.5 cm x 4.5 cm JPEG photo between 20 KB and 50 KB, and a signature between 10 KB and 20 KB.",
        },
      },
      {
        "@type": "Question",
        name: "What dimensions and KB limit does UPSC require?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "UPSC Civil Services forms accept square photos around 550x550 px (minimum 350x350 px) in JPG format between 20 KB and 300 KB.",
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
        name="Exam & Passport Photo Prep"
        description="Resize and compress photos and signatures to exact KB limits for UPSC, SSC, Indian Passport, and PAN Card forms."
        path="/exam-photo-resizer/"
      />

      <ExamPhotoTool />

      <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="text-xs sm:text-sm font-extrabold text-slate-900">
            Preparing for UPSC or State PCS Exams?
          </div>
          <p className="text-xs text-slate-600">
            Explore Prelims &amp; Mains PYQ folders for UPSC CSE, UPPCS, BPSC, Haryana PCS, WBCS &amp; HPAS.
          </p>
        </div>
        <Link
          href="/pyq/"
          className="shrink-0 min-h-[40px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
        >
          <span>Browse PYQ Papers</span>
          <span>→</span>
        </Link>
      </div>

      <AdSlot slotId={SITE_CONFIG.adSlots.examPhotoBottom} format="horizontal" />

      <article className="m-card p-6 sm:p-8 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">
          Quick Tips Before Uploading to Government Portals
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600">
          <li>
            <strong>SSC Photo &amp; Signature:</strong> Keep your face clearly visible without
            sunglasses or caps (photo ≤ 50 KB, signature ≤ 20 KB).
          </li>
          <li>
            <strong>UPSC Civil Services:</strong> Square 550×550 px JPG between 20 KB and 300 KB
            with a plain white or light background.
          </li>
          <li>
            <strong>Indian Passport &amp; PAN:</strong> Use a crisp front-facing portrait with even
            lighting and zero shadows behind your ears.
          </li>
        </ul>
      </article>
    </div>
  );
}
