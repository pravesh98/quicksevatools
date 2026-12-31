import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Scale, CheckCircle2, Info } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { ExamDirectoryJsonLd } from "@/components/SeoJsonLd";
import {
  CIVIL_SERVICES_EXAMS,
  computePrelimsTotalMarks,
  computeMainsMeritMarks,
  computeMainsQualifyingExcludedMarks,
  computeFinalMeritMarks,
} from "@/data/civilServicesExams";
import { SITE_CONFIG } from "@/lib/siteConfig";

interface ComparisonPairConfig {
  pair: string;
  targetSlug: string;
  title: string;
  h1: string;
  description: string;
  keywords: string[];
}

const COMPARISON_PAIRS: ComparisonPairConfig[] = [
  {
    pair: "upsc-vs-uppcs",
    targetSlug: "uppsc-pcs",
    title: "UPSC vs UPPCS Exam Pattern, Mains Papers & Syllabus Comparison",
    h1: "UPSC CSE vs UPPSC PCS (UPPCS) – Exam Pattern & Syllabus Comparison",
    description:
      "Compare UPSC CSE and UPPCS (UPPSC PCS): Prelims 400 marks, CSAT qualifying rules, Mains 1750 vs 1500 marks, removal of optional in UPPCS (GS-V & GS-VI), Hindi requirement, and final merit.",
    keywords: [
      "upsc vs uppcs",
      "upsc vs uppcs exam pattern",
      "upsc and uppcs common syllabus",
      "uppcs mains vs upsc mains",
    ],
  },
  {
    pair: "upsc-vs-hcs",
    targetSlug: "haryana-hcs",
    title: "UPSC vs Haryana HCS (HPSC) Exam Pattern & Marks Comparison",
    h1: "UPSC CSE vs Haryana HCS (HPSC) – Exam Pattern & Syllabus Comparison",
    description:
      "Compare UPSC CSE and Haryana HCS: Prelims 400 vs 200 marks, Mains 1750 vs 600 marks, Interview 275 vs 75 marks, Optional subject rules, and Haryana-specific preparation.",
    keywords: [
      "upsc vs hcs",
      "upsc vs haryana pcs",
      "hcs vs upsc exam pattern",
    ],
  },
  {
    pair: "upsc-vs-bpsc",
    targetSlug: "bpsc-cce",
    title: "UPSC vs BPSC CCE Exam Pattern, Mains & Optional Comparison",
    h1: "UPSC CSE vs Bihar BPSC CCE – Exam Pattern & Syllabus Comparison",
    description:
      "Compare UPSC CSE and BPSC CCE: Prelims 400 vs 150 marks, Mains 1750 vs 900 merit marks, Optional paper status (merit vs qualifying objective), Essay, Hindi, and Interview marks.",
    keywords: [
      "upsc vs bpsc",
      "upsc vs bpsc exam pattern",
      "upsc and bpsc common syllabus",
      "bpsc optional qualifying vs upsc",
    ],
  },
  {
    pair: "upsc-vs-jpsc",
    targetSlug: "jharkhand-jpsc",
    title: "UPSC vs JPSC CCE Exam Pattern, Prelims GS-II & Mains Comparison",
    h1: "UPSC CSE vs Jharkhand JPSC CCE – Exam Pattern & Syllabus Comparison",
    description:
      "Compare UPSC CSE and Jharkhand JPSC CCE: Prelims GS-II Jharkhand paper vs CSAT, Mains 1750 vs 950 merit marks, Language & Literature paper, and Final Merit 2025 vs 1050.",
    keywords: [
      "upsc vs jpsc",
      "upsc vs jpsc syllabus",
      "jpsc vs upsc exam pattern",
    ],
  },
  {
    pair: "upsc-vs-ras",
    targetSlug: "rajasthan-ras",
    title: "UPSC vs RPSC RAS Exam Pattern, Mains & Syllabus Comparison",
    h1: "UPSC CSE vs Rajasthan RPSC RAS – Exam Pattern & Syllabus Comparison",
    description:
      "Compare UPSC CSE and RPSC RAS: Prelims single paper 200 marks vs 2 papers 400 marks, Mains 800 marks vs 1750 marks, no optional in RAS, and Rajasthan-specific GS.",
    keywords: [
      "upsc vs ras",
      "upsc vs ras syllabus",
      "rpsc ras vs upsc exam pattern",
    ],
  },
  {
    pair: "upsc-vs-wbcs",
    targetSlug: "wbcs",
    title: "UPSC vs WBCS (WBPCS) Exam Pattern, Group A/B & Marks Comparison",
    h1: "UPSC CSE vs West Bengal WBCS – Exam Pattern & Syllabus Comparison",
    description:
      "Compare UPSC CSE and WBCS: Prelims single paper 200 marks vs 400 marks, Mains Group A/B 1600 marks, Arithmetic & Reasoning paper, Optional requirements, and Personality Test.",
    keywords: [
      "upsc vs wbcs",
      "wbcs vs upsc exam pattern",
      "wbpcs vs upsc mains",
    ],
  },
];

export const dynamicParams = false;

export function generateStaticParams() {
  return COMPARISON_PAIRS.map((p) => ({ pair: p.pair }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ pair: string }>;
}): Promise<Metadata> {
  const { pair } = await params;
  const cfg = COMPARISON_PAIRS.find((p) => p.pair === pair);
  if (!cfg) return {};

  const canonical = `${SITE_CONFIG.domain}/civil-services-exams/compare/${cfg.pair}/`;
  return {
    title: cfg.title,
    description: cfg.description,
    keywords: cfg.keywords,
    alternates: { canonical },
    openGraph: {
      title: cfg.title,
      description: cfg.description,
      url: canonical,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: cfg.title,
      description: cfg.description,
    },
  };
}

export default async function UpscVsStateComparePage({
  params,
}: {
  params: Promise<{ pair: string }>;
}) {
  const { pair } = await params;
  const cfg = COMPARISON_PAIRS.find((p) => p.pair === pair);
  if (!cfg) notFound();

  const upsc = CIVIL_SERVICES_EXAMS.find((e) => e.slug === "upsc-cse")!;
  const stateExam = CIVIL_SERVICES_EXAMS.find((e) => e.slug === cfg.targetSlug)!;

  const upscPrelims = computePrelimsTotalMarks(upsc);
  const statePrelims = computePrelimsTotalMarks(stateExam);
  const upscMainsMerit = computeMainsMeritMarks(upsc);
  const stateMainsMerit = computeMainsMeritMarks(stateExam);
  const upscMainsQual = computeMainsQualifyingExcludedMarks(upsc);
  const stateMainsQual = computeMainsQualifyingExcludedMarks(stateExam);
  const upscFinal = computeFinalMeritMarks(upsc);
  const stateFinal = computeFinalMeritMarks(stateExam);

  return (
    <div className="mx-auto max-w-5xl px-3 sm:px-4 py-4 sm:py-6 space-y-6">
      <ExamDirectoryJsonLd
        name={cfg.h1}
        description={cfg.description}
        path={`/civil-services-exams/compare/${cfg.pair}/`}
        lastUpdated="2026-12-31"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Civil Services Exams", path: "/civil-services-exams/" },
          { name: "Compare", path: "/civil-services-exams/compare/" },
          { name: `UPSC vs ${stateExam.shortName}`, path: `/civil-services-exams/compare/${cfg.pair}/` },
        ]}
      />

      <nav className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
        <Link href="/" className="hover:text-teal-700 font-medium">
          Home
        </Link>
        <span>/</span>
        <Link href="/civil-services-exams/" className="hover:text-teal-700 font-medium">
          Civil Services Exams
        </Link>
        <span>/</span>
        <Link href="/civil-services-exams/compare/" className="hover:text-teal-700 font-medium">
          Compare
        </Link>
        <span>/</span>
        <span className="font-bold text-slate-800">UPSC vs {stateExam.shortName}</span>
      </nav>

      <header className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-3">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-[11px] font-bold">
          <Scale className="w-3.5 h-3.5" />
          <span>Head-to-Head Pattern &amp; Syllabus Comparison</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">{cfg.h1}</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          {cfg.description} All figures below are derived directly from verified commission
          schemes for {upsc.shortName} and {stateExam.fullName}.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          <Link
            href={`/civil-services-exams/${upsc.slug}/`}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-800"
          >
            <span>{upsc.shortName} Full Pattern</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
          <Link
            href={`/civil-services-exams/${stateExam.slug}/`}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold"
          >
            <span>{stateExam.shortName} Full Pattern</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
          <Link
            href="/civil-services-exams/compare/"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700"
          >
            <ArrowLeft className="w-3 h-3" />
            <span>Compare All 7 Exams</span>
          </Link>
        </div>
      </header>

      {/* Side-by-Side Comparison Table */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
        <h2 className="text-lg font-extrabold text-slate-900">
          {upsc.shortName} vs {stateExam.shortName}: Paper &amp; Marks Breakdown
        </h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="p-3 font-bold">Parameter</th>
                <th className="p-3 font-bold">{upsc.shortName}</th>
                <th className="p-3 font-bold">{stateExam.shortName}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="p-3 font-bold text-slate-800">Conducting Commission</td>
                <td className="p-3 text-slate-700">{upsc.commission}</td>
                <td className="p-3 text-slate-700">{stateExam.commission}</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-800">Prelims Papers &amp; Marks</td>
                <td className="p-3 text-slate-700">
                  {upsc.prelimsPapers.length} papers ({upscPrelims} marks)
                </td>
                <td className="p-3 text-slate-700">
                  {stateExam.prelimsPapers.length} paper(s) ({statePrelims} marks)
                </td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-800">CSAT in Prelims</td>
                <td className="p-3 text-slate-700">
                  {upsc.csatRequired ? "Yes (Qualifying 33%)" : "No"}
                </td>
                <td className="p-3 text-slate-700">
                  {stateExam.csatRequired ? "Yes (Qualifying 33%)" : "No"}
                </td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-800">Mains Papers Count</td>
                <td className="p-3 text-slate-700">{upsc.mainsPapers.length} papers</td>
                <td className="p-3 text-slate-700">{stateExam.mainsPapers.length} papers</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-800">Mains Merit Marks</td>
                <td className="p-3 font-extrabold text-teal-800">{upscMainsMerit} marks</td>
                <td className="p-3 font-extrabold text-teal-800">{stateMainsMerit} marks</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-800">Qualifying Mains Marks Excluded</td>
                <td className="p-3 text-slate-700">{upscMainsQual} marks</td>
                <td className="p-3 text-slate-700">{stateMainsQual} marks</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-800">Optional Subject</td>
                <td className="p-3 text-slate-700">{upsc.optionalSubjectNote}</td>
                <td className="p-3 text-slate-700">{stateExam.optionalSubjectNote}</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-800">Language / Hindi Requirement</td>
                <td className="p-3 text-slate-700">
                  {upsc.hindiPaperRequired ? "Hindi/Language" : "Indian Language (Paper A)"}{" "}
                  {upsc.englishPaperRequired ? "+ English" : ""}
                </td>
                <td className="p-3 text-slate-700">
                  {stateExam.hindiPaperRequired ? "Hindi Required" : "State Language"}{" "}
                  {stateExam.englishPaperRequired ? "+ English Required" : ""}
                </td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-800">Interview / Personality Test</td>
                <td className="p-3 text-slate-700">{upsc.interviewMarks} marks</td>
                <td className="p-3 text-slate-700">{stateExam.interviewMarks} marks</td>
              </tr>
              <tr className="bg-teal-50/70">
                <td className="p-3 font-extrabold text-slate-900">Final Merit Total</td>
                <td className="p-3 font-black text-slate-900">{upscFinal} marks</td>
                <td className="p-3 font-black text-slate-900">{stateFinal} marks</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Common Subjects & Extra Prep */}
      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2.5">
          <h2 className="text-base font-extrabold text-slate-900">
            Common Subjects Shared with {upsc.shortName}
          </h2>
          <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
            {[
              "Indian History & National Movement",
              "Indian & World Geography",
              "Indian Polity, Constitution & Governance",
              "Indian Economy & Sustainable Development",
              "Environment, Ecology & Biodiversity",
              "General Science, Technology & Current Affairs",
            ].map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/civil-services-exams/common-syllabus/"
            className="inline-block text-xs font-bold text-teal-700 hover:underline pt-1"
          >
            View Complete 12-Subject Common Syllabus Matrix →
          </Link>
        </div>

        <div className="rounded-2xl border border-teal-200 bg-teal-50/50 p-5 shadow-xs space-y-2.5">
          <h2 className="text-base font-extrabold text-slate-900">
            Additional Prep Required for {stateExam.shortName}
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {stateExam.additionalPrepAfterUpsc}
          </p>
          <p className="text-xs text-slate-600 leading-relaxed">
            <strong>Qualifying Note:</strong> {stateExam.prelimsQualifyingNote}
          </p>
        </div>
      </section>

      {/* Other UPSC vs State Comparisons */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
        <h2 className="text-base font-extrabold text-slate-900">Other UPSC vs State PCS Comparisons</h2>
        <div className="flex flex-wrap gap-2">
          {COMPARISON_PAIRS.filter((p) => p.pair !== cfg.pair).map((other) => (
            <Link
              key={other.pair}
              href={`/civil-services-exams/compare/${other.pair}/`}
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:border-teal-400 text-xs font-bold text-slate-800"
            >
              {other.pair.toUpperCase().replace("-", " ")}
            </Link>
          ))}
        </div>
      </section>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-[11px] text-slate-600 flex items-start gap-2">
        <Info className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
        <p>
          QuickSevaTool is an independent examination information platform. It is not affiliated
          with UPSC or any State Public Service Commission. Candidates should refer to official
          notifications for authoritative examination details.
        </p>
      </div>

      <AdSlot slotId={SITE_CONFIG.adSlots.examPhotoBottom} format="auto" />
    </div>
  );
}
