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
  ArrowLeft,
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
import {
  usePyqMedium,
  EXAM_HI_META,
  getLocalizedMainsQuestion,
} from "@/data/pyqI18n";

interface MainsPaperClientProps {
  examId: ExamId;
  year: number;
  paper?: MainsPaperType;
}

export function MainsPaperClient({ examId, year, paper }: MainsPaperClientProps) {
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [medium, setMedium] = usePyqMedium();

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
      with_hints: false,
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
    <div className="space-y-3 sm:space-y-5">
      {/* Back Button + Official PDF Link on Right */}
      <div className="flex flex-wrap items-center justify-between gap-2 no-print">
        <Link
          href={`/pyq/${examMeta.id}/`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to {examMeta.shortName}</span>
        </Link>
        {officialPdfs.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {officialPdfs.map((pdf) => (
              <a
                key={pdf.url}
                href={pdf.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100 text-[11px] font-bold text-indigo-900 transition-colors"
              >
                <FileText className="w-3 h-3 text-indigo-700 shrink-0" />
                <span>{pdf.label}</span>
                <ExternalLink className="w-3 h-3 opacity-70 shrink-0" />
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Header Banner */}
      <div className="m-card p-3.5 sm:p-5 no-print">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h1 className="text-lg sm:text-2xl font-extrabold text-slate-900 tracking-tight truncate">
              {medium === "hi"
                ? `${EXAM_HI_META[examId].shortName} ${year} मुख्य परीक्षा ${paper || ""}`
                : `${examMeta.shortName} ${year} Mains ${paper || ""}`}
            </h1>
            <p className="text-[11px] font-semibold text-slate-500 mt-0.5">
              English Medium Paper • Separate Hindi/regional medium papers are issued officially by the commission
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {questions.length > 0 && (
              <button
                type="button"
                onClick={handlePrint}
                aria-label="Print / Save A4 PDF"
                title="Print / Save A4 PDF"
                className="shrink-0 h-9 w-9 sm:h-10 sm:w-10 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-900 hover:text-white hover:border-slate-900 text-slate-700 inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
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
          {questions.length} Questions
        </p>
      </div>

      {/* Mains Questions List */}
      {questions.length === 0 ? null : (
      <div className="space-y-4">
        {questions.map((q, idx) => {
          const isRevealed = Boolean(revealedIds[q.id]);
          const loc = getLocalizedMainsQuestion(q, medium);

          return (
            <article
              key={q.id}
              className="m-card p-4 sm:p-6 space-y-3 break-inside-avoid print:overflow-visible print:shadow-none print:border print:border-slate-300"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-full bg-slate-900 text-white font-bold">
                    {medium === "hi" ? `प्र.${idx + 1}` : `Q${idx + 1}`}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 font-bold">
                    {q.paper}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold">
                    {q.topic}
                  </span>
                  {medium === "hi" && !loc.hasHindiText && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-semibold">
                      हिन्दी PDF में उपलब्ध
                    </span>
                  )}
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 font-bold">
                  {medium === "hi"
                    ? `${q.marks} अंक • ${q.wordLimit} शब्द`
                    : `${q.marks} Marks • ${q.wordLimit} Words`}
                </span>
              </div>

              <h2 className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed whitespace-pre-line">
                {loc.question}
              </h2>

              <div className="pt-1 flex items-center justify-between gap-2 no-print">
                <button
                  type="button"
                  onClick={() => toggleReveal(q.id)}
                  className="min-h-[38px] inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-900 cursor-pointer"
                >
                  {isRevealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  <span>
                    {medium === "hi"
                      ? isRevealed
                        ? "उत्तर संकेत छिपाएं"
                        : "उत्तर-लेखन संकेत देखें"
                      : isRevealed
                      ? "Hide Approach Hint"
                      : "Show Answer-Writing Approach"}
                  </span>
                </button>
              </div>

              <div
                className={`${
                  isRevealed ? "block" : "hidden"
                } print:hidden rounded-xl bg-indigo-50/60 border border-indigo-200/80 p-3.5 text-xs sm:text-sm text-slate-700 space-y-1`}
              >
                <div className="font-bold text-indigo-950 flex items-center gap-1.5 text-xs">
                  <Lightbulb className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                  <span>{medium === "hi" ? "मुख्य बिंदु एवं संरचना" : "Key Points & Structure"}</span>
                </div>
                <p className="leading-relaxed text-slate-700">{loc.approachHint}</p>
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
    </div>
  );
}
