"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  Printer,
  BookOpen,
  Search,
  CheckCircle2,
  Eye,
  EyeOff,
  Filter,
  ExternalLink,
} from "lucide-react";
import {
  EXAMS,
  PYQ_QUESTIONS,
  PYQ_TOPICS,
  OFFICIAL_PAPER_PDFS,
  type ExamId,
  type PyqTopic,
} from "@/data/pyqData";
import { trackEvent } from "@/lib/analytics";

interface PyqBankClientProps {
  initialExam?: ExamId | "all";
  initialYear?: number | "all";
}

export function PyqBankClient({ initialExam = "all", initialYear = "all" }: PyqBankClientProps) {
  const [selectedExam, setSelectedExam] = useState<ExamId | "all">(initialExam);
  const [selectedTopic, setSelectedTopic] = useState<PyqTopic | "all">("all");
  const [selectedYear, setSelectedYear] = useState<number | "all">(initialYear);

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
  const [searchText, setSearchText] = useState("");
  const [printWithAnswers, setPrintWithAnswers] = useState(true);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  const isSinglePaperView = initialExam !== "all" && initialYear !== "all";

  const activeExamMeta =
    selectedExam === "all" ? null : EXAMS.find((e) => e.id === selectedExam) || null;

  const officialPrelimsPdfs = useMemo(() => {
    if (!isSinglePaperView || !activeExamMeta || typeof initialYear !== "number") return [];
    return OFFICIAL_PAPER_PDFS.filter(
      (p) => p.examId === activeExamMeta.id && p.stage === "prelims" && p.year === initialYear
    );
  }, [isSinglePaperView, activeExamMeta, initialYear]);

  const availableYears = useMemo(() => {
    const years = new Set<number>();
    for (const q of PYQ_QUESTIONS) {
      if (selectedExam === "all" || q.examId === selectedExam) {
        years.add(q.year);
      }
    }
    return Array.from(years).sort((a, b) => b - a);
  }, [selectedExam]);

  const topicCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const q of PYQ_QUESTIONS) {
      if (selectedExam !== "all" && q.examId !== selectedExam) continue;
      if (selectedYear !== "all" && q.year !== selectedYear) continue;
      counts[q.topic] = (counts[q.topic] || 0) + 1;
    }
    return counts;
  }, [selectedExam, selectedYear]);

  const filteredQuestions = useMemo(() => {
    const kw = searchText.trim().toLowerCase();
    return PYQ_QUESTIONS.filter((q) => {
      if (selectedExam !== "all" && q.examId !== selectedExam) return false;
      if (selectedTopic !== "all" && q.topic !== selectedTopic) return false;
      if (selectedYear !== "all" && q.year !== selectedYear) return false;
      if (kw) {
        const hay = `${q.question} ${q.options.join(" ")} ${q.topic} ${q.explanation}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    }).sort((a, b) => b.year - a.year);
  }, [selectedExam, selectedTopic, selectedYear, searchText]);

  const handlePrint = () => {
    trackEvent("pyq_print", {
      exam: selectedExam,
      topic: selectedTopic,
      with_answers: printWithAnswers,
      count: filteredQuestions.length,
    });
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-5 sm:space-y-6 pb-20 sm:pb-0">
      {/* Folder Breadcrumb Navigation */}
      <nav aria-label="PYQ Folder Path" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 no-print">
        <Link href="/" className="hover:text-teal-700 font-medium">
          Home
        </Link>
        <span>/</span>
        <Link
          href="/pyq/"
          className={initialExam === "all" && initialYear === "all" ? "font-bold text-slate-900" : "hover:text-teal-700 font-medium"}
        >
          PYQ Papers
        </Link>
        {activeExamMeta && (
          <>
            <span>/</span>
            <Link
              href={`/pyq/${activeExamMeta.id}/`}
              className={initialYear === "all" ? "font-bold text-slate-900" : "hover:text-teal-700 font-medium"}
            >
              {activeExamMeta.shortName}
            </Link>
          </>
        )}
        {initialYear !== "all" && (
          <>
            <span>/</span>
            <span className="font-bold text-slate-900">{initialYear} Paper</span>
          </>
        )}
      </nav>

      {/* Header Banner */}
      <div className="m-card p-5 sm:p-7 space-y-4 no-print">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-teal-800">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Official Prelims PYQ Bank • Printable A4</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {isSinglePaperView && activeExamMeta
                ? `${activeExamMeta.shortName} ${initialYear} Prelims Question Paper`
                : activeExamMeta
                ? `${activeExamMeta.shortName} Topic-Wise PYQs`
                : "UPSC & State PCS Topic-Wise PYQs"}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
              {isSinglePaperView && activeExamMeta
                ? `Complete ${activeExamMeta.shortName} ${initialYear} Prelims paper with official answers, explanations, and full multi-page A4 PDF print.`
                : activeExamMeta
                ? activeExamMeta.description
                : "Practice topic-wise Previous Year Questions for UPSC CSE, UPPCS, BPSC, Haryana PCS (HCS), WBCS, and HPAS — or save any filtered set as a clean A4 PDF."}
            </p>
            {isSinglePaperView && activeExamMeta && (
              <div className="pt-1 flex flex-wrap items-center gap-3 text-xs">
                <Link
                  href={`/pyq/${activeExamMeta.id}/`}
                  className="font-semibold text-slate-600 hover:text-slate-900"
                >
                  ← All {activeExamMeta.shortName} Papers
                </Link>
                <a
                  href={activeExamMeta.officialPapersUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:underline"
                >
                  <span>Official {activeExamMeta.shortName} Papers Archive</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}
          </div>

          {/* Print Controls */}
          <div className="flex flex-col sm:items-end gap-2 shrink-0 w-full sm:w-auto">
            <button
              type="button"
              onClick={handlePrint}
              disabled={filteredQuestions.length === 0}
              className="m-btn w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save A4 PDF ({filteredQuestions.length})</span>
            </button>
            <div className="grid grid-cols-2 sm:inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 text-[11px] font-semibold w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setPrintWithAnswers(false)}
                className={`min-h-[36px] px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  !printWithAnswers
                    ? "bg-slate-900 text-white shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Practice (Questions)
              </button>
              <button
                type="button"
                onClick={() => setPrintWithAnswers(true)}
                className={`min-h-[36px] px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  printWithAnswers
                    ? "bg-teal-700 text-white shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Revision (With Answers)
              </button>
            </div>
          </div>
        </div>

        {isSinglePaperView && (
          <div className="pt-3 border-t border-slate-100 space-y-2.5">
            {officialPrelimsPdfs.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {officialPrelimsPdfs.map((pdf) => (
                  <a
                    key={pdf.url}
                    href={pdf.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-teal-200 bg-teal-50 hover:bg-teal-100 text-xs font-bold text-teal-900 transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                    <span>{pdf.label}</span>
                    <ExternalLink className="w-3 h-3 opacity-70" />
                  </a>
                ))}
              </div>
            )}
            <p className="text-[11px] text-slate-500">
              Showing {filteredQuestions.length} interactive sample practice {filteredQuestions.length === 1 ? "question" : "questions"} below.{" "}
              {officialPrelimsPdfs.length > 0
                ? "Use the Official PDF buttons above for the complete 100-question booklet."
                : activeExamMeta
                ? `For the complete official question booklet, visit the ${activeExamMeta.shortName} archive link above.`
                : ""}
            </p>
          </div>
        )}

        {/* Exam Selector Tabs (hidden on single paper view) */}
        {!isSinglePaperView && (
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Select Exam
              </span>
              {activeExamMeta && (
                <a
                  href={activeExamMeta.officialPapersUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700 hover:underline"
                >
                  <span>Official {activeExamMeta.shortName} Papers Archive</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedExam("all");
                  setSelectedYear("all");
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  selectedExam === "all"
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                }`}
              >
                All 6 Exams
              </button>
              {EXAMS.map((exam) => (
                <button
                  key={exam.id}
                  type="button"
                  onClick={() => {
                    setSelectedExam(exam.id);
                    setSelectedYear("all");
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    selectedExam === exam.id
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {exam.shortName}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Topic-Wise Filter Pills + Year + Search (hidden on single paper view) */}
        {!isSinglePaperView && (
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <Filter className="w-3.5 h-3.5 text-teal-600" />
              <span>Filter by Topic</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedTopic("all")}
                className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  selectedTopic === "all"
                    ? "bg-teal-700 text-white border-teal-700"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                }`}
              >
                All Topics
              </button>
              {PYQ_TOPICS.map((topic) => {
                const count = topicCounts[topic] || 0;
                if (count === 0) return null;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                      selectedTopic === topic
                        ? "bg-teal-700 text-white border-teal-700"
                        : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {topic} ({count})
                  </button>
                );
              })}
            </div>

            <div className="grid gap-2.5 sm:grid-cols-[1fr_180px]">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Search keyword (e.g. Delimitation, Article 3, Kunwar Singh, Ramsar)..."
                  className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-teal-600"
                />
              </div>
              <select
                value={selectedYear === "all" ? "all" : String(selectedYear)}
                onChange={(e) =>
                  setSelectedYear(e.target.value === "all" ? "all" : Number(e.target.value))
                }
                aria-label="Filter by Year"
                className="px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 text-slate-700 font-semibold focus:bg-white focus:outline-none focus:border-teal-600"
              >
                <option value="all">All Years</option>
                {availableYears.map((yr) => (
                  <option key={yr} value={String(yr)}>
                    {yr} Prelims
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Print-Only Sheet Header */}
      <div className="hidden print:block border-b-2 border-slate-900 pb-3 mb-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl font-bold text-slate-900">
            {activeExamMeta ? activeExamMeta.fullName : "UPSC & State PCS Previous Year Questions"}
          </h2>
          <span className="text-xs font-semibold text-slate-600">
            QuickSevaTool.com/pyq
          </span>
        </div>
        <p className="text-xs text-slate-600 mt-1">
          Topic: {selectedTopic === "all" ? "All Topics" : selectedTopic} • Year:{" "}
          {selectedYear === "all" ? "All Years" : selectedYear} • Mode:{" "}
          {printWithAnswers ? "Revision (With Answer Key)" : "Practice (Questions Only)"} •{" "}
          {filteredQuestions.length} Questions
        </p>
      </div>

      {/* Questions List */}
      {filteredQuestions.length === 0 ? (
        <div className="m-card p-6 sm:p-8 text-center space-y-2 no-print">
          <p className="text-sm font-bold text-slate-900">
            {isSinglePaperView && officialPrelimsPdfs.length > 0
              ? `Official ${activeExamMeta?.shortName ?? ""} ${initialYear} Prelims PDFs Available Above`
              : "No matching questions found"}
          </p>
          <p className="text-xs text-slate-500">
            {isSinglePaperView && officialPrelimsPdfs.length > 0
              ? "Click the Official GS Paper-I or CSAT Paper-II PDF buttons above to open or download the complete official question booklet."
              : "Try clearing your keyword filter or switching to All Topics / All Years."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((q, idx) => {
            const examLabel = EXAMS.find((e) => e.id === q.examId)?.shortName || q.examId.toUpperCase();
            const picked = selectedAnswers[q.id];
            const isRevealed = Boolean(revealedIds[q.id]) || picked !== undefined;
            const showAnswerInPrint = printWithAnswers ? "print:block" : "print:hidden";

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
                    <span className="px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200 font-bold">
                      {examLabel} {q.year}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold">
                      {q.topic}
                    </span>
                  </div>
                  <span className="text-slate-400 font-medium">{q.paper}</span>
                </div>

                <h2 className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                  {q.question}
                </h2>

                <div className="grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt, optIdx) => {
                    const letter = String.fromCharCode(65 + optIdx);
                    const isCorrect = optIdx === q.answerIndex;
                    const isPicked = picked === optIdx;

                    let optionStyle =
                      "border-slate-200 bg-slate-50/60 hover:bg-white text-slate-800";
                    if (isPicked) {
                      optionStyle = isCorrect
                        ? "border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold"
                        : "border-rose-400 bg-rose-50 text-rose-900";
                    } else if (isRevealed && isCorrect) {
                      optionStyle = "border-emerald-400 bg-emerald-50/70 text-emerald-900 font-semibold";
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() =>
                          setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`text-left min-h-[44px] px-3.5 py-3 rounded-xl border text-[13px] sm:text-sm leading-snug transition-colors cursor-pointer flex items-start gap-2 print:min-h-0 print:py-1.5 print:border-slate-200 print:bg-white print:text-slate-900 ${optionStyle}`}
                      >
                        <span className="font-bold shrink-0">({letter})</span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Screen Toggle + Answer Explanation */}
                <div className="pt-1 flex items-center justify-between gap-2 no-print">
                  <button
                    type="button"
                    onClick={() => toggleReveal(q.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-900 cursor-pointer"
                  >
                    {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{isRevealed ? "Hide Answer" : "Show Answer & Explanation"}</span>
                  </button>
                </div>

                <div
                  className={`${
                    isRevealed ? "block" : "hidden"
                  } ${showAnswerInPrint} rounded-xl bg-emerald-50/70 border border-emerald-200/80 p-3 text-xs text-slate-700 space-y-1 print:bg-slate-50 print:border-slate-300`}
                >
                  <div className="font-bold text-emerald-900 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>
                      Answer: ({String.fromCharCode(65 + q.answerIndex)}) {q.options[q.answerIndex]}
                    </span>
                  </div>
                  <p className="leading-relaxed text-slate-600">{q.explanation}</p>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Dedicated Exam & Year-Wise Links for SEO & Quick Navigation */}
      <div className="m-card p-5 space-y-4 no-print">
        {isSinglePaperView && activeExamMeta ? (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                More {activeExamMeta.shortName} Papers
              </h3>
              <Link
                href={`/pyq/${activeExamMeta.id}/`}
                className="text-xs font-semibold text-teal-700 hover:underline"
              >
                All {activeExamMeta.shortName} Papers →
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {availableYears.map((yr) => (
                <Link
                  key={yr}
                  href={`/pyq/${activeExamMeta.id}/${yr}/`}
                  className={`px-3 py-1.5 rounded-full border text-xs font-semibold transition-colors ${
                    yr === initialYear
                      ? "bg-slate-900 text-white border-slate-900"
                      : "border-slate-200 bg-white hover:border-teal-300 hover:bg-teal-50/50 text-slate-700 hover:text-teal-800"
                  }`}
                >
                  {activeExamMeta.shortName} {yr}
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Browse by Exam
              </h3>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {EXAMS.map((exam) => (
                  <Link
                    key={exam.id}
                    href={`/pyq/${exam.id}/`}
                    className="rounded-xl border border-slate-200/80 bg-slate-50/70 hover:bg-white hover:border-teal-300 px-3.5 py-2.5 transition-all flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 truncate">{exam.shortName} PYQs</div>
                      <div className="text-[11px] text-slate-500 truncate">{exam.latestCycle}</div>
                    </div>
                    <span className="text-xs text-teal-700 font-bold shrink-0">→</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-slate-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Year-Wise Prelims Papers
              </h3>
              <div className="flex flex-wrap gap-2">
                {Array.from(
                  new Map(
                    PYQ_QUESTIONS.map((q) => [`${q.examId}-${q.year}`, { examId: q.examId, year: q.year }])
                  ).values()
                )
                  .sort((a, b) => b.year - a.year || a.examId.localeCompare(b.examId))
                  .map(({ examId, year }) => {
                    const label = EXAMS.find((e) => e.id === examId)?.shortName || examId.toUpperCase();
                    return (
                      <Link
                        key={`${examId}-${year}`}
                        href={`/pyq/${examId}/${year}/`}
                        className="px-3 py-1.5 rounded-full border border-slate-200 bg-white hover:border-teal-300 hover:bg-teal-50/50 text-xs font-semibold text-slate-700 hover:text-teal-800 transition-colors"
                      >
                        {label} {year}
                      </Link>
                    );
                  })}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Mobile Sticky Action Bar */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur border-t border-slate-200 px-3 py-2.5 flex items-center gap-2 no-print">
        <button
          type="button"
          onClick={() => setPrintWithAnswers((v) => !v)}
          className="flex-1 min-h-[44px] px-3 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800"
        >
          {printWithAnswers ? "Mode: With Answers" : "Mode: Questions Only"}
        </button>
        <button
          type="button"
          onClick={handlePrint}
          disabled={filteredQuestions.length === 0}
          className="flex-1 min-h-[44px] px-3 rounded-xl bg-teal-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-50"
        >
          <Printer className="w-4 h-4" />
          <span>Save A4 PDF</span>
        </button>
      </div>
    </div>
  );
}
