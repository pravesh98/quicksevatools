import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { ExamDirectoryJsonLd } from "@/components/SeoJsonLd";
import { CivilServicesDirectoryClient } from "@/components/CivilServicesDirectoryClient";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title:
    "UPSC & State PCS Exam Pattern & Syllabus Directory (CSE, UPPCS, HCS, WBCS, JPSC, BPSC, RAS)",
  description:
    "Explore UPSC CSE (IAS) and 6 State PCS examination patterns (UPPCS, Haryana HCS, WBCS, Jharkhand JPSC, Bihar BPSC, RPSC RAS): Prelims, Mains, marks distribution, qualifying vs merit rules, and common syllabus.",
  keywords: [
    "upsc exam pattern",
    "upsc syllabus",
    "uppcs exam pattern",
    "uppsc syllabus",
    "haryana hcs exam pattern",
    "haryana pcs syllabus",
    "wbcs exam pattern",
    "wbpcs mains syllabus",
    "jpsc exam pattern",
    "jharkhand pcs syllabus",
    "bpsc exam pattern",
    "ras exam pattern",
    "rajasthan pcs syllabus",
    "upsc vs state pcs",
    "state pcs exam comparison",
    "civil services exam marks distribution",
  ],
  alternates: { canonical: `${SITE_CONFIG.domain}/civil-services-exams/` },
  openGraph: {
    title: "UPSC & State PCS Exam Pattern & Syllabus Directory",
    description:
      "Compare UPSC CSE, UPPCS, HCS, WBCS, JPSC, BPSC, and RPSC RAS exam patterns, paper-wise marks, qualifying criteria, and overlapping syllabus.",
    url: `${SITE_CONFIG.domain}/civil-services-exams/`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UPSC & State PCS Exam Pattern & Syllabus Directory",
    description:
      "Complete exam patterns, marks distribution, qualifying vs merit rules, and common syllabus for UPSC & 6 State PCS exams.",
  },
};

const DIRECTORY_FAQS = [
  {
    q: "Which State PCS exams share the closest syllabus with UPSC CSE?",
    a: "UPPCS (UPPSC) and Haryana HCS follow the GS I–IV structure (including Ethics) closely aligned with UPSC Mains, while adding state-specific papers or units. BPSC and RPSC RAS also share core History, Polity, Geography, Economy, and Science topics.",
  },
  {
    q: "Are Prelims marks counted in the final merit list for UPSC and State PCS?",
    a: "No. Across UPSC CSE, UPPCS, HCS, WBCS, JPSC, BPSC, and RPSC RAS, the Preliminary Examination is strictly a screening stage to shortlist candidates for Mains. Final merit is calculated solely from Mains merit papers plus the Interview/Personality Test.",
  },
];

export default function CivilServicesDirectoryPage() {
  return (
    <div className="mx-auto max-w-6xl px-3 sm:px-4 py-4 sm:py-6 space-y-6">
      <ExamDirectoryJsonLd
        name="UPSC & State PCS Examination Pattern and Syllabus Directory"
        description="Comprehensive directory of UPSC CSE and 6 State PCS exam patterns, marks, qualifying vs merit rules, and common syllabus."
        path="/civil-services-exams/"
        lastUpdated="2026-12-31"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Civil Services Exams", path: "/civil-services-exams/" },
        ]}
        faqs={DIRECTORY_FAQS}
      />

      <div className="flex flex-wrap items-center justify-between gap-2 no-print">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/pyq/"
          className="text-xs font-bold text-teal-700 hover:underline"
        >
          Practice Previous Year Papers (PYQs) →
        </Link>
      </div>

      <header className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs space-y-2.5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-teal-800">
          UPSC &amp; 6 Major State PCS
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Civil Services Exam Pattern &amp; Syllabus Directory
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
          Explore official Prelims, Mains, and Interview schemes, qualifying vs merit marks,
          subject-wise syllabus, and preparation overlap across <strong>UPSC CSE (IAS)</strong>,{" "}
          <strong>UPPCS (UPPSC)</strong>, <strong>Haryana HCS (HPSC)</strong>,{" "}
          <strong>WBCS (WBPSC)</strong>, <strong>Jharkhand JPSC</strong>,{" "}
          <strong>Bihar BPSC</strong>, and <strong>Rajasthan RPSC RAS</strong>.
        </p>
      </header>

      <CivilServicesDirectoryClient />

      {/* Comparison & Common Syllabus Hub Links */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-3 no-print">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
            UPSC vs State PCS Comparisons &amp; Common Syllabus
          </h2>
          <Link
            href="/civil-services-exams/common-syllabus/"
            className="text-xs font-bold text-teal-700 hover:underline"
          >
            Full Common Syllabus Guide →
          </Link>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { href: "/civil-services-exams/common-syllabus/", label: "UPSC & State PCS Common Syllabus" },
            { href: "/civil-services-exams/compare/", label: "Interactive Comparison Tool" },
            { href: "/civil-services-exams/compare/upsc-vs-uppcs/", label: "UPSC vs UPPCS" },
            { href: "/civil-services-exams/compare/upsc-vs-hcs/", label: "UPSC vs Haryana HCS" },
            { href: "/civil-services-exams/compare/upsc-vs-bpsc/", label: "UPSC vs BPSC" },
            { href: "/civil-services-exams/compare/upsc-vs-jpsc/", label: "UPSC vs JPSC" },
            { href: "/civil-services-exams/compare/upsc-vs-ras/", label: "UPSC vs RPSC RAS" },
            { href: "/civil-services-exams/compare/upsc-vs-wbcs/", label: "UPSC vs WBCS" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:border-teal-400 text-xs font-bold text-slate-800"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-3">
        <h2 className="text-lg font-extrabold text-slate-900">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {DIRECTORY_FAQS.map((item) => (
            <div key={item.q} className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5">
              <h3 className="text-sm font-bold text-slate-900">{item.q}</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-slate-500 border-t border-slate-100 pt-2">
          QuickSevaTool is an independent examination information platform. It is not affiliated
          with UPSC or any State Public Service Commission. Candidates should refer to official
          notifications for authoritative examination details.
        </p>
      </section>

      <div className="no-print">
        <AdSlot slotId={SITE_CONFIG.adSlots.examPhotoBottom} format="horizontal" />
      </div>
    </div>
  );
}
