import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, FileText } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { ExamDirectoryJsonLd } from "@/components/SeoJsonLd";
import { CIVIL_SERVICES_EXAMS } from "@/data/civilServicesExams";
import {
  generatePyqMetadata,
  getExamPyqStages,
  getExamStagePyqYears,
  getExamStageYearPapers,
} from "@/lib/civilServicesSeo";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const dynamicParams = false;

export function generateStaticParams() {
  return CIVIL_SERVICES_EXAMS.filter((e) => getExamPyqStages(e.slug).length > 0).map(
    (e) => ({ slug: e.slug })
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const exam = CIVIL_SERVICES_EXAMS.find((e) => e.slug === slug);
  if (!exam || getExamPyqStages(exam.slug).length === 0) return {};
  return generatePyqMetadata(exam);
}

export default async function ExamPyqHubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exam = CIVIL_SERVICES_EXAMS.find((e) => e.slug === slug);
  const stages = exam ? getExamPyqStages(exam.slug) : [];
  if (!exam || stages.length === 0) notFound();

  const collectionItems = stages.map((st) => ({
    name: `${exam.shortName} ${st === "prelims" ? "Prelims" : "Mains"} PYQ`,
    path: `/civil-services-exams/${exam.slug}/pyq/${st}/`,
  }));

  return (
    <div className="mx-auto max-w-5xl px-3 sm:px-4 py-4 sm:py-6 space-y-6">
      <ExamDirectoryJsonLd
        name={`${exam.shortName} Previous Year Question Papers`}
        description={`Previous year question papers for ${exam.fullName}, organized by stage, year, and paper.`}
        path={`/civil-services-exams/${exam.slug}/pyq/`}
        lastUpdated={exam.officialSources.lastVerifiedAt}
        alternateName={exam.aliases}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Civil Services Exams", path: "/civil-services-exams/" },
          { name: exam.shortName, path: `/civil-services-exams/${exam.slug}/` },
          { name: "PYQ", path: `/civil-services-exams/${exam.slug}/pyq/` },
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
        <span className="font-bold text-slate-800">PYQ</span>
      </nav>

      <header className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-teal-50 border border-teal-200 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-teal-800">
            {exam.commission}
          </span>
          <Link
            href={`/civil-services-exams/${exam.slug}/`}
            className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{exam.shortName} Overview</span>
          </Link>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          {exam.shortName} Previous Year Question Papers
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Browse verified {exam.fullName} ({exam.aliases.slice(0, 4).join(", ")}) previous year
          question papers organized by examination stage, year, and individual paper.
        </p>
        <div className="flex flex-wrap gap-2 text-xs font-bold">
          <Link
            href={`/civil-services-exams/${exam.slug}/syllabus/`}
            className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800"
          >
            {exam.shortName} Syllabus
          </Link>
          <Link
            href={`/civil-services-exams/${exam.slug}/exam-pattern/`}
            className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800"
          >
            {exam.shortName} Exam Pattern
          </Link>
        </div>
      </header>

      {stages.map((st) => {
        const years = getExamStagePyqYears(exam.slug, st);
        const stageLabel = st === "prelims" ? "Prelims" : "Mains";
        return (
          <section
            key={st}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-extrabold text-slate-900">
                {exam.shortName} {stageLabel} Question Papers ({years.length} Years)
              </h2>
              <Link
                href={`/civil-services-exams/${exam.slug}/pyq/${st}/`}
                className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:underline"
              >
                <span>All {stageLabel} Years</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {years.map((yr) => {
                const papers = getExamStageYearPapers(exam.slug, st, yr);
                return (
                  <Link
                    key={`${st}-${yr}`}
                    href={`/civil-services-exams/${exam.slug}/pyq/${st}/${yr}/`}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 hover:border-teal-400 p-3.5 space-y-1 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-extrabold text-slate-900">
                        {stageLabel} {yr}
                      </span>
                      <FileText className="w-4 h-4 text-teal-700" />
                    </div>
                    <p className="text-xs text-slate-600">
                      {papers.map((p) => p.paperName).join(" • ")}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}

      <AdSlot slotId={SITE_CONFIG.adSlots.examPhotoBottom} format="auto" />
    </div>
  );
}
