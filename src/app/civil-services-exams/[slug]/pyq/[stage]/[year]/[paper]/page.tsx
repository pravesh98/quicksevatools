import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { ExamDirectoryJsonLd, PyqQuestionsJsonLd } from "@/components/SeoJsonLd";
import { PyqBankClient } from "@/components/PyqBankClient";
import { MainsPaperClient } from "@/components/MainsPaperClient";
import { CIVIL_SERVICES_EXAMS } from "@/data/civilServicesExams";
import {
  PYQ_QUESTIONS,
  MAINS_QUESTIONS,
  type MainsPaperType,
} from "@/data/pyqData";
import {
  generatePaperPyqMetadata,
  getExamPyqStages,
  getExamStagePyqYears,
  getExamStageYearPapers,
  getPyqExamId,
  type PyqStageSlug,
} from "@/lib/civilServicesSeo";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const dynamicParams = false;

export function generateStaticParams() {
  const out: Array<{ slug: string; stage: string; year: string; paper: string }> = [];
  for (const exam of CIVIL_SERVICES_EXAMS) {
    for (const stage of getExamPyqStages(exam.slug)) {
      for (const year of getExamStagePyqYears(exam.slug, stage)) {
        for (const p of getExamStageYearPapers(exam.slug, stage, year)) {
          out.push({ slug: exam.slug, stage, year: String(year), paper: p.paperSlug });
        }
      }
    }
  }
  return out;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; stage: string; year: string; paper: string }>;
}): Promise<Metadata> {
  const { slug, stage, year, paper } = await params;
  const exam = CIVIL_SERVICES_EXAMS.find((e) => e.slug === slug);
  const yr = Number(year);
  if (!exam || (stage !== "prelims" && stage !== "mains") || !Number.isInteger(yr)) return {};
  const entry = getExamStageYearPapers(exam.slug, stage, yr).find((p) => p.paperSlug === paper);
  if (!entry) return {};
  return generatePaperPyqMetadata(exam, stage, yr, entry.paperName, entry.paperSlug);
}

export default async function ExamIndividualPaperPyqPage({
  params,
}: {
  params: Promise<{ slug: string; stage: string; year: string; paper: string }>;
}) {
  const { slug, stage, year, paper } = await params;
  const exam = CIVIL_SERVICES_EXAMS.find((e) => e.slug === slug);
  const yr = Number(year);
  if (!exam || (stage !== "prelims" && stage !== "mains") || !Number.isInteger(yr)) notFound();

  const st = stage as PyqStageSlug;
  const yearPapers = getExamStageYearPapers(exam.slug, st, yr);
  const entry = yearPapers.find((p) => p.paperSlug === paper);
  const pyqExamId = getPyqExamId(exam.slug);
  if (!entry || !pyqExamId) notFound();

  const stageLabel = st === "prelims" ? "Prelims" : "Mains";
  const otherYears = getExamStagePyqYears(exam.slug, st).filter(
    (otherYr) =>
      otherYr !== yr &&
      getExamStageYearPapers(exam.slug, st, otherYr).some((p) => p.paperSlug === entry.paperSlug)
  );
  const siblingPapers = yearPapers.filter((p) => p.paperSlug !== entry.paperSlug);

  const seoQuestions =
    st === "prelims"
      ? PYQ_QUESTIONS.filter((q) => {
          if (q.examId !== pyqExamId || q.year !== yr) return false;
          if (entry.paperSlug === "csat") return q.paper.toLowerCase().includes("csat");
          if (entry.paperSlug === "gs-2")
            return !q.paper.toLowerCase().includes("csat") && q.paper.toLowerCase().includes("paper-ii");
          return !q.paper.toLowerCase().includes("csat") && !q.paper.toLowerCase().includes("paper-ii");
        }).map((q) => ({
          question: q.question,
          answerText:
            q.answerIndex !== null && q.answerIndex !== undefined
              ? `(${String.fromCharCode(65 + q.answerIndex)}) ${q.options[q.answerIndex]}. ${q.explanation}`
              : q.explanation,
        }))
      : MAINS_QUESTIONS.filter(
          (q) => q.examId === pyqExamId && q.year === yr && q.paper === entry.paperName
        ).map((q) => ({
          question: q.question,
          answerText: q.approachHint,
        }));

  return (
    <div className="mx-auto max-w-5xl px-3 sm:px-4 py-4 sm:py-6 space-y-5">
      <PyqQuestionsJsonLd
        paperName={`${exam.shortName} ${stageLabel} ${yr} ${entry.paperName}`}
        path={`/civil-services-exams/${exam.slug}/pyq/${st}/${yr}/${entry.paperSlug}/`}
        questions={seoQuestions}
      />
      <ExamDirectoryJsonLd
        name={`${exam.shortName} ${stageLabel} ${yr} ${entry.paperName}`}
        description={`${exam.fullName} ${stageLabel} ${yr} ${entry.paperName} question paper (${entry.questionCount} questions).`}
        path={`/civil-services-exams/${exam.slug}/pyq/${st}/${yr}/${entry.paperSlug}/`}
        lastUpdated={exam.officialSources.lastVerifiedAt}
        alternateName={exam.aliases}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Civil Services Exams", path: "/civil-services-exams/" },
          { name: exam.shortName, path: `/civil-services-exams/${exam.slug}/` },
          { name: "PYQ", path: `/civil-services-exams/${exam.slug}/pyq/` },
          { name: stageLabel, path: `/civil-services-exams/${exam.slug}/pyq/${st}/` },
          { name: String(yr), path: `/civil-services-exams/${exam.slug}/pyq/${st}/${yr}/` },
          {
            name: entry.paperName,
            path: `/civil-services-exams/${exam.slug}/pyq/${st}/${yr}/${entry.paperSlug}/`,
          },
        ]}
        digitalDocument={{
          name: `${exam.shortName} ${stageLabel} ${yr} ${entry.paperName}`,
          description: `Question paper for ${exam.fullName} ${stageLabel} ${yr} ${entry.paperName}.`,
          year: yr,
          language: "en",
        }}
      />

      <nav className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 no-print">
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
        <Link
          href={`/civil-services-exams/${exam.slug}/pyq/${st}/${yr}/`}
          className="hover:text-teal-700"
        >
          {yr}
        </Link>
        <span>/</span>
        <span className="font-bold text-slate-800">{entry.paperName}</span>
      </nav>

      {st === "prelims" ? (
        <PyqBankClient
          initialExam={pyqExamId}
          initialYear={yr}
          initialPaper={entry.paperSlug === "csat" ? "csat" : "gs1"}
        />
      ) : (
        <MainsPaperClient
          examId={pyqExamId}
          year={yr}
          paper={entry.paperName as MainsPaperType}
        />
      )}

      {/* Related Papers & Years Internal Linking */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4 no-print">
        {siblingPapers.length > 0 && (
          <div className="space-y-2">
            <h2 className="text-sm font-extrabold text-slate-900">
              Other {exam.shortName} {stageLabel} {yr} Papers
            </h2>
            <div className="flex flex-wrap gap-2">
              {siblingPapers.map((p) => (
                <Link
                  key={p.paperSlug}
                  href={`/civil-services-exams/${exam.slug}/pyq/${st}/${yr}/${p.paperSlug}/`}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:border-teal-400 text-xs font-bold text-slate-800"
                >
                  {p.paperName}
                </Link>
              ))}
            </div>
          </div>
        )}

        {otherYears.length > 0 && (
          <div className="space-y-2">
            <h2 className="text-sm font-extrabold text-slate-900">
              {entry.paperName} Across Other Years
            </h2>
            <div className="flex flex-wrap gap-2">
              {otherYears.map((otherYr) => (
                <Link
                  key={otherYr}
                  href={`/civil-services-exams/${exam.slug}/pyq/${st}/${otherYr}/${entry.paperSlug}/`}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:border-teal-400 text-xs font-bold text-slate-800"
                >
                  {otherYr}
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      <AdSlot slotId={SITE_CONFIG.adSlots.examPhotoBottom} format="auto" />
    </div>
  );
}
