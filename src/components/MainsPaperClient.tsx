"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  Printer,
  FileText,
  Eye,
  EyeOff,
  ExternalLink,
  Lightbulb,
} from "lucide-react";
import {
  EXAMS,
  MAINS_QUESTIONS,
  OFFICIAL_PAPER_PDFS,
  mainsPaperToSlug,
  type ExamId,
  type MainsPaperType,
} from "@/data/pyqData";
import { trackEvent } from "@/lib/analytics";

interface MainsPaperClientProps {
  examId: ExamId;
  year: number;
  paper?: MainsPaperType;
}

export function MainsPaperClient({ examId, year, paper }: MainsPaperClientProps) {
  const [printWithHints, setPrintWithHints] = useState(true);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("print") === "1") {
      const timer = setTimeout(() => {
        window.print();
      }, 350);
      return () => clearTimeout(timer);
    }
  }, []);

  const examMeta = EXAMS.find((e) => e.id === examId);

  const questions = useMemo(
    () =>
      MAINS_QUESTIONS.filter(
        (q) => q.examId === examId && q.year === year && (!paper || q.paper === paper)
      ),
    [examId, year, paper]
  );

  const officialPdfs = useMemo(
    () =>
      OFFICIAL_PAPER_PDFS.filter(
        (p) =>
          p.examId === examId &&
          p.stage === "mains" &&
          p.year === year &&
          (!paper || !p.paper || p.paper === paper)
      ),
    [examId, year, paper]
  );

  const siblingPapers = useMemo(() => {
    const papers = new Set<MainsPaperType>();
    for (const q of MAINS_QUESTIONS) {
      if (q.examId === examId && q.year === year) papers.add(q.paper);
    }
    return Array.from(papers);
  }, [examId, year]);

  const availableMainsYears = useMemo(() => {
    const yrs = new Set<number>();
    for (const q of MAINS_QUESTIONS) {
      if (q.examId === examId) yrs.add(q.year);
    }
    return Array.from(yrs).sort((a, b) => b - a);
  }, [examId]);

  const handlePrint = () => {
    trackEvent("pyq_mains_print", {
      exam: examId,
      year,
      with_hints: printWithHints,
      count: questions.length,
    });
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  if (!examMeta) return null;

  return (
    <div className="space-y-3 sm:space-y-5 pb-20 sm:pb-0">
      {/* Breadcrumb */}
      <nav aria-label="PYQ Folder Path" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 no-print">
        <Link href="/" className="hover:text-teal-700 font-medium">
          Home
        </Link>
        <span>/</span>
        <Link href="/pyq/" className="hover:text-teal-700 font-medium">
          PYQ Papers
        </Link>
        <span>/</span>
        <Link href={`/pyq/${examMeta.id}/`} className="hover:text-teal-700 font-medium">
          {examMeta.shortName}
        </Link>
        <span>/</span>
        {paper ? (
          <>
            <Link href={`/pyq/${examMeta.id}/mains/${year}/`} className="hover:text-teal-700 font-medium">
              {year} Mains
            </Link>
            <span>/</span>
            <span className="font-bold text-slate-900">{paper}</span>
          </>
        ) : (
          <span className="font-bold text-slate-900">{year} Mains Paper</span>
        )}
      </nav>

      {/* Header Banner */}
      <div className="m-card p-3.5 sm:p-6 space-y-3 no-print">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1 flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <h1 className="text-lg sm:text-3xl font-extrabold text-slate-900 tracking-tight truncate">
                {examMeta.shortName} {year} Mains {paper || ""}
              </h1>
              <a
                href={examMeta.officialPapersUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-white text-[11px] sm:text-xs font-semibold text-teal-700"
              >
                <span>Portal</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {questions.length > 0 && (
            <div className="flex flex-col sm:items-end gap-2 shrink-0 w-full sm:w-auto">
              <button
                type="button"
                onClick={handlePrint}
                className="m-btn w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save A4 PDF ({questions.length})</span>
              </button>
              <div className="grid grid-cols-2 sm:inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 text-[11px] font-semibold w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setPrintWithHints(false)}
                  className={`min-h-[34px] px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    !printWithHints
                      ? "bg-slate-900 text-white shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Practice
                </button>
                <button
                  type="button"
                  onClick={() => setPrintWithHints(true)}
                  className={`min-h-[34px] px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    printWithHints
                      ? "bg-teal-700 text-white shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  With Hints
                </button>
              </div>
            </div>
          )}
        </div>

        {officialPdfs.length > 0 && (
          <div className="pt-2.5 border-t border-slate-100 flex flex-wrap gap-2">
            {officialPdfs.map((pdf) => (
              <a
                key={pdf.url}
                href={pdf.url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100 text-[11px] sm:text-sm font-bold text-indigo-900 transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-indigo-700 shrink-0" />
                <span className="truncate">{pdf.label}</span>
                <ExternalLink className="w-3 h-3 opacity-70 shrink-0" />
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Print-Only Sheet Header */}
      <div className="hidden print:block border-b-2 border-slate-900 pb-3 mb-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl font-bold text-slate-900">
            {examMeta.shortName} {year} Mains {paper ? `${paper} ` : ""}Question Paper
          </h2>
          <span className="text-xs font-semibold text-slate-600">
            QuickSevaTool.com/pyq
          </span>
        </div>
        <p className="text-xs text-slate-600 mt-1">
          Mode: {printWithHints ? "Revision (With Approach Hints)" : "Practice (Questions Only)"} •{" "}
          {questions.length} Questions
        </p>
      </div>

      {/* Mains Questions List OR Embedded Full Official Paper */}
      {questions.length === 0 && officialPdfs.length > 0 ? (
        <div className="m-card p-3 sm:p-4 space-y-3 no-print">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              {officialPdfs[0].label}
            </span>
            <a
              href={officialPdfs[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-indigo-700 hover:underline inline-flex items-center gap-1"
            >
              <span>Full Screen / Download</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <div className="w-full h-[75vh] min-h-[520px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
            <iframe
              src={`https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(
                officialPdfs[0].url
              )}`}
              title={officialPdfs[0].label}
              className="w-full h-full border-0"
            />
          </div>
        </div>
      ) : (
      <div className="space-y-4">
        {questions.map((q, idx) => {
          const isRevealed = Boolean(revealedIds[q.id]);
          const showHintInPrint = printWithHints ? "print:block" : "print:hidden";

          return (
            <article
              key={q.id}
              className="m-card p-4 sm:p-6 space-y-3 break-inside-avoid print:overflow-visible print:shadow-none print:border print:border-slate-300"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-full bg-slate-900 text-white font-bold">
                    Q{idx + 1}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 font-bold">
                    {q.paper}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold">
                    {q.topic}
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 font-bold">
                  {q.marks} Marks • {q.wordLimit} Words
                </span>
              </div>

              <h2 className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                {q.question}
              </h2>

              <div className="pt-1 flex items-center justify-between gap-2 no-print">
                <button
                  type="button"
                  onClick={() => toggleReveal(q.id)}
                  className="min-h-[38px] inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-900 cursor-pointer"
                >
                  {isRevealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  <span>{isRevealed ? "Hide Approach Hint" : "Show Answer-Writing Approach"}</span>
                </button>
              </div>

              <div
                className={`${
                  isRevealed ? "block" : "hidden"
                } ${showHintInPrint} rounded-xl bg-indigo-50/60 border border-indigo-200/80 p-3.5 text-xs sm:text-sm text-slate-700 space-y-1 print:bg-slate-50 print:border-slate-300`}
              >
                <div className="font-bold text-indigo-950 flex items-center gap-1.5 text-xs">
                  <Lightbulb className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                  <span>Key Points & Structure</span>
                </div>
                <p className="leading-relaxed text-slate-700">{q.approachHint}</p>
              </div>
            </article>
          );
        })}
      </div>
      )}

      {/* Bottom Exam Navigation */}
      <div className="m-card p-4 sm:p-5 space-y-4 no-print">
        {siblingPapers.length > 1 && (
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {examMeta.shortName} {year} Mains Papers
            </h3>
            <div className="flex flex-wrap gap-2">
              {siblingPapers.map((p) => (
                <Link
                  key={p}
                  href={`/pyq/${examMeta.id}/mains/${year}/${mainsPaperToSlug(p)}/`}
                  className={`min-h-[38px] inline-flex items-center px-3.5 py-1.5 rounded-full border text-xs font-semibold transition-colors ${
                    p === paper
                      ? "bg-indigo-700 text-white border-indigo-700"
                      : "border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/50 text-slate-700 hover:text-indigo-800"
                  }`}
                >
                  {p}
                </Link>
              ))}
            </div>
          </div>
        )}
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            More {examMeta.shortName} Mains Years
          </h3>
          <Link
            href={`/pyq/${examMeta.id}/`}
            className="text-xs font-semibold text-teal-700 hover:underline"
          >
            All {examMeta.shortName} Papers →
          </Link>
        </div>
        <div className="flex flex-wrap gap-2">
          {availableMainsYears.map((yr) => (
            <Link
              key={yr}
              href={`/pyq/${examMeta.id}/mains/${yr}/`}
              className={`min-h-[38px] inline-flex items-center px-3.5 py-1.5 rounded-full border text-xs font-semibold transition-colors ${
                yr === year && !paper
                  ? "bg-slate-900 text-white border-slate-900"
                  : "border-slate-200 bg-white hover:border-teal-300 hover:bg-teal-50/50 text-slate-700 hover:text-teal-800"
              }`}
            >
              {examMeta.shortName} {yr} Mains
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile Sticky Action Bar (only when questions exist) */}
      {questions.length > 0 && (
        <div className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur border-t border-slate-200 px-3 py-2.5 flex items-center gap-2 no-print">
          <button
            type="button"
            onClick={() => setPrintWithHints((v) => !v)}
            className="flex-1 min-h-[44px] px-3 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800"
          >
            {printWithHints ? "Mode: With Hints" : "Mode: Questions Only"}
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="flex-1 min-h-[44px] px-3 rounded-xl bg-teal-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
          >
            <Printer className="w-4 h-4" />
            <span>Save A4 PDF</span>
          </button>
        </div>
      )}
    </div>
  );
}
