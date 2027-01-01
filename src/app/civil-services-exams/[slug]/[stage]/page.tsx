import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { ExamDirectoryJsonLd } from "@/components/SeoJsonLd";
import {
  CIVIL_SERVICES_EXAMS,
  computePrelimsTotalMarks,
  computePrelimsMeritMarks,
  computeMainsWrittenTotalMarks,
  computeMainsMeritMarks,
  computeMainsQualifyingExcludedMarks,
  computeFinalMeritMarks,
} from "@/data/civilServicesExams";
import { SITE_CONFIG } from "@/lib/siteConfig";

import {
  generateSyllabusMetadata,
  generateExamPatternMetadata,
  generateStageMetadata,
  getExamPyqStages,
} from "@/lib/civilServicesSeo";

const STAGES = ["prelims", "mains", "interview", "syllabus", "exam-pattern"] as const;
type StageSlug = (typeof STAGES)[number];

interface Props {
  params: Promise<{ slug: string; stage: string }>;
}

export async function generateStaticParams() {
  const out: Array<{ slug: string; stage: StageSlug }> = [];
  for (const exam of CIVIL_SERVICES_EXAMS) {
    for (const stage of STAGES) {
      out.push({ slug: exam.slug, stage });
    }
  }
  return out;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, stage } = await params;
  const exam = CIVIL_SERVICES_EXAMS.find((e) => e.slug === slug);
  if (!exam || !STAGES.includes(stage as StageSlug)) return {};

  const st = stage as StageSlug;
  if (st === "syllabus") return generateSyllabusMetadata(exam);
  if (st === "exam-pattern") return generateExamPatternMetadata(exam);
  return generateStageMetadata(exam, st);
}

export default async function ExamStagePage({ params }: Props) {
  const { slug, stage } = await params;
  const exam = CIVIL_SERVICES_EXAMS.find((e) => e.slug === slug);
  if (!exam || !STAGES.includes(stage as StageSlug)) notFound();

  const st = stage as StageSlug;
  const prelimsTotal = computePrelimsTotalMarks(exam);
  const prelimsMerit = computePrelimsMeritMarks(exam);
  const mainsWritten = computeMainsWrittenTotalMarks(exam);
  const mainsMerit = computeMainsMeritMarks(exam);
  const mainsExcluded = computeMainsQualifyingExcludedMarks(exam);
  const finalMerit = computeFinalMeritMarks(exam);

  const stageLabel =
    st === "prelims"
      ? "Prelims"
      : st === "mains"
      ? "Mains"
      : st === "syllabus"
      ? "Syllabus"
      : st === "exam-pattern"
      ? "Exam Pattern"
      : exam.interviewName;
  const hasPyq = getExamPyqStages(exam.slug).length > 0;

  return (
    <div className="mx-auto max-w-5xl px-3 sm:px-4 py-4 sm:py-6 space-y-6">
      <ExamDirectoryJsonLd
        name={`${exam.shortName} ${stageLabel}`}
        description={`Detailed ${stageLabel} for ${exam.fullName}.`}
        path={`/civil-services-exams/${exam.slug}/${st}/`}
        lastUpdated={exam.officialSources.lastVerifiedAt}
        alternateName={exam.aliases}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Civil Services Exams", path: "/civil-services-exams/" },
          { name: exam.shortName, path: `/civil-services-exams/${exam.slug}/` },
          { name: stageLabel, path: `/civil-services-exams/${exam.slug}/${st}/` },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-2 no-print">
        <Link
          href={`/civil-services-exams/${exam.slug}/`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to {exam.shortName} Overview</span>
        </Link>
        <div className="flex items-center gap-1.5 text-xs">
          {STAGES.map((s) => (
            <Link
              key={s}
              href={`/civil-services-exams/${exam.slug}/${s}/`}
              className={`px-2.5 py-1 rounded-lg font-bold capitalize border ${
                s === st
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              {s.replace("-", " ")}
            </Link>
          ))}
          {hasPyq && (
            <Link
              href={`/civil-services-exams/${exam.slug}/pyq/`}
              className="px-2.5 py-1 rounded-lg font-bold border bg-teal-50 text-teal-800 border-teal-200 hover:bg-teal-100"
            >
              PYQ
            </Link>
          )}
        </div>
      </div>

      <header className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-2">
        <span className="inline-flex items-center rounded-full bg-teal-50 border border-teal-200 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-teal-800">
          {exam.commission}
        </span>
        <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900">
          {exam.fullName} ({exam.shortName}) — {stageLabel}
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Aliases: {exam.aliases.join(", ")} • Last verified: {exam.officialSources.lastVerifiedAt}
        </p>
      </header>

      {st === "prelims" && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
          <h2 className="text-lg font-extrabold text-slate-900">
            Prelims Papers &amp; Marks ({prelimsTotal} Total | {prelimsMerit} Cutoff Merit)
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-3 font-bold">Paper</th>
                  <th className="p-3 font-bold">Subject</th>
                  <th className="p-3 font-bold text-right">Marks</th>
                  <th className="p-3 font-bold">Duration</th>
                  <th className="p-3 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {exam.prelimsPapers.map((p) => (
                  <tr key={p.paperCode}>
                    <td className="p-3 font-bold text-slate-900">{p.paperCode}</td>
                    <td className="p-3 text-slate-800">{p.subject}</td>
                    <td className="p-3 font-bold text-right">{p.marks}</td>
                    <td className="p-3 text-slate-600">{p.duration || "—"}</td>
                    <td className="p-3 font-semibold">{p.meritStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs sm:text-sm text-slate-600">{exam.prelimsQualifyingNote}</p>
          <div className="space-y-3 pt-2">
            <h3 className="text-base font-extrabold text-slate-900">Prelims Syllabus Subjects</h3>
            {exam.prelimsSubjects.map((grp) => (
              <div key={grp.groupName} className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                <h4 className="text-sm font-bold text-slate-900 mb-2">{grp.groupName}</h4>
                <ul className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3 text-xs text-slate-700">
                  {grp.subjects.map((sub) => (
                    <li key={sub} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                      <span>{sub}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {st === "mains" && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
          <h2 className="text-lg font-extrabold text-slate-900">
            Mains Papers &amp; Breakdown ({mainsMerit} Merit Marks
            {mainsExcluded > 0 ? ` / ${mainsWritten} Written` : ""})
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-3 font-bold">Paper</th>
                  <th className="p-3 font-bold">Subject &amp; Breakdown</th>
                  <th className="p-3 font-bold text-right">Marks</th>
                  <th className="p-3 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {exam.mainsPapers.map((p) => (
                  <tr key={p.paperCode}>
                    <td className="p-3 font-bold text-slate-900">{p.paperCode}</td>
                    <td className="p-3 text-slate-800">
                      <div className="font-semibold">{p.subject}</div>
                      {p.breakdown && (
                        <div className="text-xs text-slate-600 mt-0.5">{p.breakdown}</div>
                      )}
                    </td>
                    <td className="p-3 font-bold text-right">{p.marks}</td>
                    <td className="p-3 font-semibold">{p.meritStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs sm:text-sm text-slate-700">
            <strong>Optional Subject:</strong> {exam.optionalSubjectNote}
          </p>
          {exam.mainsNote && <p className="text-xs text-slate-600">{exam.mainsNote}</p>}
        </section>
      )}

      {st === "interview" && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
          <h2 className="text-lg font-extrabold text-slate-900">
            {exam.interviewName} &amp; Final Selection Merit ({finalMerit} Marks)
          </h2>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
              <span className="text-xs text-slate-500 block">Mains Merit Marks</span>
              <strong className="text-xl font-extrabold text-slate-900">{mainsMerit}</strong>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
              <span className="text-xs text-slate-500 block">{exam.interviewName}</span>
              <strong className="text-xl font-extrabold text-slate-900">
                {exam.interviewMarks}
              </strong>
            </div>
            <div className="rounded-xl bg-teal-50 border border-teal-200 p-4">
              <span className="text-xs text-teal-800 block">Final Merit Total</span>
              <strong className="text-xl font-extrabold text-teal-900">{finalMerit}</strong>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 font-semibold">{exam.finalMeritNote}</p>
          {exam.interviewNote && (
            <p className="text-xs text-slate-600 leading-relaxed">{exam.interviewNote}</p>
          )}
        </section>
      )}

      {st === "syllabus" && (
        <section className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900">
              Preliminary Examination Syllabus
            </h2>
            <div className="space-y-3">
              {exam.prelimsSubjects.map((grp) => (
                <div
                  key={grp.groupName}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
                >
                  <h3 className="text-sm font-extrabold text-slate-900">
                    {grp.groupName} ({grp.subjects.length} Topics)
                  </h3>
                  <ul className="mt-2 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3 text-xs text-slate-700">
                    {grp.subjects.map((sub) => (
                      <li key={sub} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900">
              Mains Paper-Wise Syllabus &amp; Optional Rules
            </h2>
            <div className="space-y-2.5">
              {exam.mainsPapers.map((p) => (
                <div
                  key={p.paperCode}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900">
                      {p.paperCode}: {p.subject}
                    </h3>
                    <span className="text-xs font-bold text-teal-800">
                      {p.marks} Marks • {p.meritStatus}
                    </span>
                  </div>
                  {p.breakdown && (
                    <p className="text-xs text-slate-600 mt-1">{p.breakdown}</p>
                  )}
                </div>
              ))}
            </div>
            <p className="text-xs sm:text-sm text-slate-700">
              <strong>Optional Subject:</strong> {exam.optionalSubjectNote}
            </p>
          </div>
        </section>
      )}

      {st === "exam-pattern" && (
        <section className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
            <h2 className="text-lg font-extrabold text-slate-900">
              Selection Stages &amp; Final Merit ({finalMerit} Marks)
            </h2>
            <div className="grid gap-3 sm:grid-cols-3 text-xs">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                <span className="text-slate-500 block">Prelims (Screening)</span>
                <strong className="text-lg font-extrabold text-slate-900">
                  {prelimsTotal} Marks ({prelimsMerit} Cutoff)
                </strong>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                <span className="text-slate-500 block">Mains Merit</span>
                <strong className="text-lg font-extrabold text-slate-900">
                  {mainsMerit} Marks
                  {mainsExcluded > 0 ? ` (${mainsExcluded} Qualifying)` : ""}
                </strong>
              </div>
              <div className="rounded-xl bg-teal-50 border border-teal-200 p-3.5">
                <span className="text-teal-800 block">
                  {exam.interviewName} + Final Merit
                </span>
                <strong className="text-lg font-extrabold text-teal-900">
                  {exam.interviewMarks} + {mainsMerit} = {finalMerit}
                </strong>
              </div>
            </div>
            <p className="text-xs text-slate-600">{exam.prelimsQualifyingNote}</p>
            <p className="text-xs font-semibold text-slate-800">{exam.finalMeritNote}</p>
          </div>
        </section>
      )}

      <div className="no-print">
        <AdSlot slotId={SITE_CONFIG.adSlots.examPhotoBottom} format="horizontal" />
      </div>
    </div>
  );
}
