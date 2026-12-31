import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { ExamDirectoryJsonLd } from "@/components/SeoJsonLd";
import { ExamCompareClient } from "@/components/ExamCompareClient";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Compare UPSC vs State PCS Exam Patterns (UPPCS, HCS, WBCS, JPSC, BPSC, RAS)",
  description:
    "Side-by-side comparison of UPSC CSE, UPPCS, Haryana HCS, WBCS, JPSC, BPSC, and RPSC RAS: Prelims marks, CSAT qualifying rules, Mains papers, Optional subjects, Hindi/English requirements, and final merit.",
  keywords: [
    "upsc vs state pcs",
    "state pcs exam comparison",
    "uppcs vs upsc pattern",
    "bpsc vs upsc mains",
    "hcs vs upsc pattern",
    "civil services exam marks distribution",
    "state pcs optional subjects",
  ],
  alternates: { canonical: `${SITE_CONFIG.domain}/civil-services-exams/compare/` },
  openGraph: {
    title: "Compare UPSC vs State PCS Exam Patterns",
    description:
      "Compare Prelims, CSAT, Mains merit marks, Optional subjects, Hindi/English papers, and Interview marks across UPSC and 6 State PCS exams.",
    url: `${SITE_CONFIG.domain}/civil-services-exams/compare/`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Compare UPSC vs State PCS Exam Patterns",
    description:
      "Side-by-side comparison of UPSC CSE and UPPCS, HCS, WBCS, JPSC, BPSC, RPSC RAS.",
  },
};

export default function CivilServicesComparePage() {
  return (
    <div className="mx-auto max-w-6xl px-3 sm:px-4 py-4 sm:py-6 space-y-5">
      <ExamDirectoryJsonLd
        name="UPSC vs State PCS Examination Comparison Tool"
        description="Compare Prelims, Mains, CSAT, Optional, Language, Interview, and Final Merit marks across UPSC CSE and 6 State PCS examinations."
        path="/civil-services-exams/compare/"
        lastUpdated="2026-12-31"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Civil Services Exams", path: "/civil-services-exams/" },
          { name: "Compare Exams", path: "/civil-services-exams/compare/" },
        ]}
      />

      <header className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-teal-800">
          Side-by-Side Comparison
        </span>
        <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          UPSC vs State PCS — Examination Pattern Comparison
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-3xl">
          Compare Prelims marks, CSAT qualifying rules, Mains merit totals, Optional subject
          requirements, compulsory Hindi/English papers, and Interview weightage across all 7
          examinations.
        </p>
      </header>

      <ExamCompareClient />

      <div className="no-print">
        <AdSlot slotId={SITE_CONFIG.adSlots.examPhotoBottom} format="horizontal" />
      </div>
    </div>
  );
}
