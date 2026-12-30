import Link from "next/link";
import { FolderOpen, ExternalLink, Printer, PlayCircle, FileText } from "lucide-react";
import {
  EXAMS,
  PYQ_QUESTIONS,
  MAINS_QUESTIONS,
  OFFICIAL_PAPER_PDFS,
  LAST_PYQ_SYNC_DATE,
  mainsPaperToSlug,
  type ExamId,
} from "@/data/pyqData";

export function PyqExamFoldersGrid() {
  return (
    <div className="space-y-6">
      <nav aria-label="PYQ Folder Path" className="flex items-center gap-1.5 text-xs text-slate-500">
        <Link href="/" className="hover:text-teal-700 font-medium">
          Home
        </Link>
        <span>/</span>
        <span className="font-bold text-slate-900">PYQ Papers</span>
      </nav>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-teal-800">
            UPSC &amp; State PCS Prelims + Mains
          </span>
          <span className="text-[11px] font-semibold text-slate-500">
            Auto-synced: {LAST_PYQ_SYNC_DATE}
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Previous Year Question Papers (PYQs)
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
          Select an exam below to browse year-wise Prelims &amp; Mains papers, practice online, or download/print a clean A4 PDF.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {EXAMS.map((exam) => {
          const examQuestions = PYQ_QUESTIONS.filter((q) => q.examId === exam.id);
          const examMains = MAINS_QUESTIONS.filter((q) => q.examId === exam.id);
          const pdfPrelimsYears = OFFICIAL_PAPER_PDFS.filter(
            (p) => p.examId === exam.id && p.stage === "prelims"
          ).map((p) => p.year);
          const pdfMainsYears = OFFICIAL_PAPER_PDFS.filter(
            (p) => p.examId === exam.id && p.stage === "mains"
          ).map((p) => p.year);
          const years = Array.from(
            new Set([...examQuestions.map((q) => q.year), ...pdfPrelimsYears])
          ).sort((a, b) => b - a);
          const mainsYears = Array.from(
            new Set([...examMains.map((q) => q.year), ...pdfMainsYears])
          ).sort((a, b) => b - a);
          const allYears = Array.from(new Set([...years, ...mainsYears])).sort((a, b) => b - a);
          const latestYear = allYears[0];
          const oldestYear = allYears[allYears.length - 1];
          return (
            <Link
              key={exam.id}
              href={`/pyq/${exam.id}/`}
              className="group rounded-2xl border border-slate-200 bg-white hover:border-teal-400 hover:shadow-md p-4 sm:p-5 transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="h-10 w-10 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                    <FolderOpen className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full">
                      {years.length} Prelims
                    </span>
                    {mainsYears.length > 0 && (
                      <span className="text-[11px] font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-full">
                        {mainsYears.length} Mains
                      </span>
                    )}
                  </div>
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900 group-hover:text-teal-700 transition-colors">
                    {exam.shortName}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{exam.commission}</p>
                </div>
                {latestYear && oldestYear && (
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold text-slate-600">
                    <span>
                      Latest: <strong className="text-slate-900">{latestYear}</strong>
                    </span>
                    <span className="text-slate-300">•</span>
                    <span>
                      Oldest: <strong className="text-slate-900">{oldestYear}</strong>
                    </span>
                  </div>
                )}
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {allYears.map((yr) => (
                    <span
                      key={yr}
                      className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700"
                    >
                      {yr}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function ExamYearsFolderView({ examId }: { examId: ExamId }) {
  const exam = EXAMS.find((e) => e.id === examId);
  if (!exam) return null;

  const examQuestions = PYQ_QUESTIONS.filter((q) => q.examId === exam.id);
  const pdfPrelimsYears = OFFICIAL_PAPER_PDFS.filter(
    (p) => p.examId === exam.id && p.stage === "prelims"
  ).map((p) => p.year);
  const years = Array.from(
    new Set([...examQuestions.map((q) => q.year), ...pdfPrelimsYears])
  ).sort((a, b) => b - a);
  const examMains = MAINS_QUESTIONS.filter((q) => q.examId === exam.id);
  const pdfMainsYears = OFFICIAL_PAPER_PDFS.filter(
    (p) => p.examId === exam.id && p.stage === "mains"
  ).map((p) => p.year);
  const mainsYears = Array.from(
    new Set([...examMains.map((q) => q.year), ...pdfMainsYears])
  ).sort((a, b) => b - a);

  return (
    <div className="space-y-6">
      <nav aria-label="PYQ Folder Path" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
        <Link href="/" className="hover:text-teal-700 font-medium">
          Home
        </Link>
        <span>/</span>
        <Link href="/pyq/" className="hover:text-teal-700 font-medium">
          PYQ Papers
        </Link>
        <span>/</span>
        <span className="font-bold text-slate-900">{exam.shortName}</span>
      </nav>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-teal-800">
            {exam.latestCycle}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {exam.shortName} Question Papers (Prelims &amp; Mains)
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">{exam.description}</p>
        </div>
        <a
          href={exam.officialPapersUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-teal-300 text-xs font-semibold text-slate-700 hover:text-teal-800 transition-colors"
        >
          <span>Official {exam.shortName} Portal</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Prelims Question Papers */}
      <div className="space-y-3">
        <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
          Prelims Question Papers
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {years.map((yr) => {
            const yearQs = examQuestions.filter((q) => q.year === yr);
            const topics = Array.from(new Set(yearQs.map((q) => q.topic)));
            const paperName = yearQs[0]?.paper || "Prelims GS Paper";

            return (
              <div
                key={yr}
                className="group relative rounded-2xl border border-slate-200 bg-white hover:border-teal-400 hover:shadow-md p-4 sm:p-5 shadow-xs transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-xs font-bold">
                      {exam.shortName} {yr}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">{paperName}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-teal-700 transition-colors">
                    <Link
                      href={`/pyq/${exam.id}/${yr}/`}
                      className="after:absolute after:inset-0 focus:outline-none"
                    >
                      {exam.shortName} {yr} Prelims Question Paper
                    </Link>
                  </h3>
                  <p className="text-xs text-slate-500">
                    {yearQs.length > 0
                      ? `Topics: ${topics.join(" • ")} (${yearQs.length} ${yearQs.length === 1 ? "Question" : "Questions"})`
                      : `Official ${exam.shortName} ${yr} Prelims PDF Booklet (GS-I & CSAT)`}
                  </p>
                </div>

                {/* 2 Action Buttons: Download PDF & Practice Exam */}
                <div className="relative z-10 grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-100">
                  <Link
                    href={`/pyq/${exam.id}/${yr}/?print=1`}
                    rel="nofollow"
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs sm:text-sm font-bold transition-colors"
                  >
                    <Printer className="w-4 h-4 text-teal-700 shrink-0" />
                    <span>Download PDF</span>
                  </Link>
                  <Link
                    href={`/pyq/${exam.id}/${yr}/`}
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold transition-colors"
                  >
                    <PlayCircle className="w-4 h-4 text-teal-400 shrink-0" />
                    <span>Practice Exam</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mains Question Papers (Separate Card per Paper: GS-I, GS-II, GS-III, GS-IV, Essay) */}
      {mainsYears.length > 0 && (
        <div className="space-y-3 pt-2">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
            Mains Question Papers (Separate Papers)
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {mainsYears.flatMap((yr) => {
              const yearMains = examMains.filter((q) => q.year === yr);
              const pdfPapers = OFFICIAL_PAPER_PDFS.filter(
                (p) => p.examId === exam.id && p.stage === "mains" && p.year === yr && p.paper
              ).map((p) => p.paper!);
              const papers = Array.from(new Set([...yearMains.map((q) => q.paper), ...pdfPapers]));
              return papers.map((paperName) => {
                const paperQs = yearMains.filter((q) => q.paper === paperName);
                const paperSlug = mainsPaperToSlug(paperName);

                return (
                  <div
                    key={`mains-${yr}-${paperSlug}`}
                    className="group relative rounded-2xl border border-indigo-200/80 bg-white hover:border-indigo-400 hover:shadow-md p-4 sm:p-5 shadow-xs transition-all flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-indigo-700 text-white text-xs font-bold">
                          {exam.shortName} {yr} • {paperName}
                        </span>
                        <span className="text-xs font-semibold text-indigo-700">Mains</span>
                      </div>
                      <h3 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-indigo-700 transition-colors">
                        <Link
                          href={`/pyq/${exam.id}/mains/${yr}/${paperSlug}/`}
                          className="after:absolute after:inset-0 focus:outline-none"
                        >
                          {exam.shortName} {yr} Mains {paperName} Paper
                        </Link>
                      </h3>
                      <p className="text-xs text-slate-500">
                        {paperQs.length} {paperQs.length === 1 ? "Question" : "Questions"} • Printable A4 PDF &amp; Approach Hints
                      </p>
                    </div>

                    <div className="relative z-10 grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-100">
                      <Link
                        href={`/pyq/${exam.id}/mains/${yr}/${paperSlug}/?print=1`}
                        rel="nofollow"
                        className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs sm:text-sm font-bold transition-colors"
                      >
                        <Printer className="w-4 h-4 text-teal-700 shrink-0" />
                        <span>Download PDF</span>
                      </Link>
                      <Link
                        href={`/pyq/${exam.id}/mains/${yr}/${paperSlug}/`}
                        className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs sm:text-sm font-bold transition-colors"
                      >
                        <FileText className="w-4 h-4 text-indigo-200 shrink-0" />
                        <span>Open Paper</span>
                      </Link>
                    </div>
                  </div>
                );
              });
            })}
          </div>
        </div>
      )}
    </div>
  );
}
