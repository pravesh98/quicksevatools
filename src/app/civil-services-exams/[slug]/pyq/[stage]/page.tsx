import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, FileText } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { ExamDirectoryJsonLd } from "@/components/SeoJsonLd";
import { CIVIL_SERVICES_EXAMS } from "@/data/civilServicesExams";
import {
  generateStagePyqMetadata,
  getExamPyqStages,
  getExamStagePyqYears,
  getExamStageYearPapers,
  type PyqStageSlug,
} from "@/lib/civilServicesSeo";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const dynamicParams = false;

export function generateStaticParams() {
  const out: Array<{ slug: string; stage: string }> = [];
  for (const exam of CIVIL_SERVICES_EXAMS) {
    for (const stage of getExamPyqStages(exam.slug)) {
      out.push({ slug: exam.slug, stage });
    }
  }
  return out;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; stage: string }>;
}): Promise<Metadata> {
  const { slug, stage } = await params;
  const exam = CIVIL_SERVICES_EXAMS.find((e) => e.slug === slug);
  if (!exam || (stage !== "prelims" && stage !== "mains")) return {};
  if (getExamStagePyqYears(exam.slug, stage).length === 0) return {};
  return generateStagePyqMetadata(exam, stage);
}

export default async function ExamStagePyqPage({
  params,
}: {
  params: Promise<{ slug: string; stage: string }>;
}) {
  const { slug, stage } = await params;
  const exam = CIVIL_SERVICES_EXAMS.find((e) => e.slug === slug);
  if (!exam || (stage !== "prelims" && stage !== "mains")) notFound();

  const st = stage as PyqStageSlug;
  const years = getExamStagePyqYears(exam.slug, st);
  if (years.length === 0) notFound();

  const stageLabel = st === "prelims" ? "Prelims" : "Mains";
  const collectionItems = years.map((yr) => ({
    name: `${exam.shortName} ${stageLabel} ${yr} Question Papers`,
    path: `/civil-services-exams/${exam.slug}/pyq/${st}/${yr}/`,
  }));

  return (
    <div className="mx-auto max-w-5xl px-3 sm:px-4 py-4 sm:py-6 space-y-6">
      <ExamDirectoryJsonLd
        name={`${exam.shortName} ${stageLabel} Previous Year Question Papers`}
        description={`Year-wise ${exam.shortName} ${stageLabel} question papers.`}
        path={`/civil-services-exams/${exam.slug}/pyq/${st}/`}
        lastUpdated={exam.officialSources.lastVerifiedAt}
        alternateName={exam.aliases}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Civil Services Exams", path: "/civil-services-exams/" },
          { name: exam.shortName, path: `/civil-services-exams/${exam.slug}/` },
          { name: "PYQ", path: `/civil-services-exams/${exam.slug}/pyq/` },
          { name: stageLabel, path: `/civil-services-exams/${exam.slug}/pyq/${st}/` },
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
        <span className="font-bold text-slate-800">{stageLabel}</span>
      </nav>

      <header className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-2.5">
        <Link
          href={`/civil-services-exams/${exam.slug}/pyq/`}
          className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All {exam.shortName} PYQs</span>
        </Link>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          {exam.shortName} {stageLabel} Previous Year Question Papers
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Select a year below to open individual {exam.shortName} {stageLabel.toLowerCase()} papers
          from {years[years.length - 1]} to {years[0]}.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {years.map((yr) => {
          const papers = getExamStageYearPapers(exam.slug, st, yr);
          return (
            <div
              key={yr}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-3"
            >
              <div className="flex items-center justify-between">
                <Link
                  href={`/civil-services-exams/${exam.slug}/pyq/${st}/${yr}/`}
                  className="text-base font-extrabold text-slate-900 hover:text-teal-700"
                >
                  {stageLabel} {yr}
                </Link>
                <FileText className="w-4 h-4 text-teal-700" />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {papers.map((p) => (
                  <Link
                    key={p.paperSlug}
                    href={`/civil-services-exams/${exam.slug}/pyq/${st}/${yr}/${p.paperSlug}/`}
                    className="px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:border-teal-400 text-xs font-bold text-slate-800"
                  >
                    {p.paperName} ({p.questionCount})
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <AdSlot slotId={SITE_CONFIG.adSlots.examPhotoBottom} format="auto" />
    </div>
  );
}
