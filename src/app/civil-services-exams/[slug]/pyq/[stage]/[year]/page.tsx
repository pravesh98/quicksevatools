import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, FileText } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { ExamDirectoryJsonLd } from "@/components/SeoJsonLd";
import { CIVIL_SERVICES_EXAMS } from "@/data/civilServicesExams";
import {
  generateYearPyqMetadata,
  getExamPyqStages,
  getExamStagePyqYears,
  getExamStageYearPapers,
  type PyqStageSlug,
} from "@/lib/civilServicesSeo";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const dynamicParams = false;

export function generateStaticParams() {
  const out: Array<{ slug: string; stage: string; year: string }> = [];
  for (const exam of CIVIL_SERVICES_EXAMS) {
    for (const stage of getExamPyqStages(exam.slug)) {
      for (const year of getExamStagePyqYears(exam.slug, stage)) {
        out.push({ slug: exam.slug, stage, year: String(year) });
      }
    }
  }
  return out;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; stage: string; year: string }>;
}): Promise<Metadata> {
  const { slug, stage, year } = await params;
  const exam = CIVIL_SERVICES_EXAMS.find((e) => e.slug === slug);
  const yr = Number(year);
  if (!exam || (stage !== "prelims" && stage !== "mains") || !Number.isInteger(yr)) return {};
  if (getExamStageYearPapers(exam.slug, stage, yr).length === 0) return {};
  return generateYearPyqMetadata(exam, stage, yr);
}

export default async function ExamYearPyqPage({
  params,
}: {
  params: Promise<{ slug: string; stage: string; year: string }>;
}) {
  const { slug, stage, year } = await params;
  const exam = CIVIL_SERVICES_EXAMS.find((e) => e.slug === slug);
  const yr = Number(year);
  if (!exam || (stage !== "prelims" && stage !== "mains") || !Number.isInteger(yr)) notFound();

  const st = stage as PyqStageSlug;
  const papers = getExamStageYearPapers(exam.slug, st, yr);
  if (papers.length === 0) notFound();

  const allYears = getExamStagePyqYears(exam.slug, st);
  const idx = allYears.indexOf(yr);
  const newerYear = idx > 0 ? allYears[idx - 1] : null;
  const olderYear = idx >= 0 && idx < allYears.length - 1 ? allYears[idx + 1] : null;

  const stageLabel = st === "prelims" ? "Prelims" : "Mains";
  const collectionItems = papers.map((p) => ({
    name: `${exam.shortName} ${stageLabel} ${yr} ${p.paperName}`,
    path: `/civil-services-exams/${exam.slug}/pyq/${st}/${yr}/${p.paperSlug}/`,
  }));

  return (
    <div className="mx-auto max-w-5xl px-3 sm:px-4 py-4 sm:py-6 space-y-6">
      <ExamDirectoryJsonLd
        name={`${exam.shortName} ${stageLabel} ${yr} Previous Year Question Papers`}
        description={`Question papers for ${exam.shortName} ${stageLabel} ${yr}.`}
        path={`/civil-services-exams/${exam.slug}/pyq/${st}/${yr}/`}
        lastUpdated={exam.officialSources.lastVerifiedAt}
        alternateName={exam.aliases}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Civil Services Exams", path: "/civil-services-exams/" },
          { name: exam.shortName, path: `/civil-services-exams/${exam.slug}/` },
          { name: "PYQ", path: `/civil-services-exams/${exam.slug}/pyq/` },
          { name: stageLabel, path: `/civil-services-exams/${exam.slug}/pyq/${st}/` },
          { name: String(yr), path: `/civil-services-exams/${exam.slug}/pyq/${st}/${yr}/` },
        ]}
        collectionItems={collectionItems}
      />

      <nav className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
        <Link href="/" className="hover:text-teal-700">
          Home
        </Link>
        <span>/</span>
        <Link href="/civil-services-exams/" className="hover:text-teal-700">
          Civil Services Exams
        </Link>
        <span>/</span>
        <Link href={`/civil-services-exams/${exam.slug}/`} className="hover:text-teal-700">
          {exam.shortName}
        </Link>
        <span>/</span>
        <Link href={`/civil-services-exams/${exam.slug}/pyq/`} className="hover:text-teal-700">
          PYQ
        </Link>
        <span>/</span>
        <Link
          href={`/civil-services-exams/${exam.slug}/pyq/${st}/`}
          className="hover:text-teal-700"
        >
          {stageLabel}
        </Link>
        <span>/</span>
        <span className="font-bold text-slate-800">{yr}</span>
      </nav>

      <header className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-2.5">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          {exam.shortName} {stageLabel} {yr} Question Papers
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Available papers for {exam.fullName} {stageLabel} {yr} examination cycle.
        </p>
        <div className="flex flex-wrap gap-2 pt-1 text-xs font-bold">
          {newerYear && (
            <Link
              href={`/civil-services-exams/${exam.slug}/pyq/${st}/${newerYear}/`}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{stageLabel} {newerYear}</span>
            </Link>
          )}
          {olderYear && (
            <Link
              href={`/civil-services-exams/${exam.slug}/pyq/${st}/${olderYear}/`}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800"
            >
              <span>{stageLabel} {olderYear}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-2">
        {papers.map((p) => (
          <Link
            key={p.paperSlug}
            href={`/civil-services-exams/${exam.slug}/pyq/${st}/${yr}/${p.paperSlug}/`}
            className="group rounded-2xl border border-slate-200 bg-white hover:border-teal-400 hover:shadow-md p-5 shadow-xs transition-all space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-[11px] font-bold">
                {yr}
              </span>
              <FileText className="w-4 h-4 text-teal-700" />
            </div>
            <h2 className="text-lg font-extrabold text-slate-900 group-hover:text-teal-700">
              {p.paperName}
            </h2>
            <p className="text-xs text-slate-500">{p.questionCount} Questions</p>
          </Link>
        ))}
      </section>

      <AdSlot slotId={SITE_CONFIG.adSlots.examPhotoBottom} format="auto" />
    </div>
  );
}
