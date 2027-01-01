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
  ArrowLeft,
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
import {
  usePyqMedium,
  EXAM_HI_META,
  TOPIC_HI_LABELS,
  getLocalizedPrelimsQuestion,
} from "@/data/pyqI18n";

interface PyqBankClientProps {
  initialExam?: ExamId | "all";
  initialYear?: number | "all";
  initialPaper?: "all" | "gs1" | "csat";
}

export function PyqBankClient({
  initialExam = "all",
  initialYear = "all",
  initialPaper = "all",
}: PyqBankClientProps) {
  const [medium, setMedium] = usePyqMedium();
  const [selectedExam, setSelectedExam] = useState<ExamId | "all">(initialExam);
  const [selectedTopic, setSelectedTopic] = useState<PyqTopic | "all">("all");
  const [selectedYear, setSelectedYear] = useState<number | "all">(initialYear);
  const [selectedPaper, setSelectedPaper] = useState<"all" | "gs1" | "csat">(initialPaper);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const p = params.get("paper");
    if (p === "csat") setSelectedPaper("csat");
    else if (p === "gs1") setSelectedPaper("gs1");
    if (params.get("print") === "1") {
      const timer = setTimeout(() => {
        window.print();
      }, 350);
      return () => clearTimeout(timer);
    }
  }, []);
  const [searchText, setSearchText] = useState("");
  const [printMode, setPrintMode] = useState<"questions" | "answer-key">("questions");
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
    for (const pdf of OFFICIAL_PAPER_PDFS) {
      if (pdf.stage === "prelims" && (selectedExam === "all" || pdf.examId === selectedExam)) {
        years.add(pdf.year);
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

  const paperSplitCounts = useMemo(() => {
    let gs1 = 0;
    let csat = 0;
    for (const q of PYQ_QUESTIONS) {
      if (selectedExam !== "all" && q.examId !== selectedExam) continue;
      if (selectedYear !== "all" && q.year !== selectedYear) continue;
      if (q.paper.toLowerCase().includes("csat")) csat++;
      else gs1++;
    }
    return { gs1, csat };
  }, [selectedExam, selectedYear]);

  const effectivePaper =
    isSinglePaperView && paperSplitCounts.gs1 > 0 && paperSplitCounts.csat > 0 && selectedPaper === "all"
      ? "gs1"
      : selectedPaper;

  const filteredQuestions = useMemo(() => {
    const kw = searchText.trim().toLowerCase();
    return PYQ_QUESTIONS.filter((q) => {
      if (selectedExam !== "all" && q.examId !== selectedExam) return false;
      if (selectedTopic !== "all" && q.topic !== selectedTopic) return false;
      if (selectedYear !== "all" && q.year !== selectedYear) return false;
      if (effectivePaper === "csat" && !q.paper.toLowerCase().includes("csat")) return false;
      if (effectivePaper === "gs1" && q.paper.toLowerCase().includes("csat")) return false;
      if (kw) {
        const hay = `${q.question} ${q.options.join(" ")} ${q.topic} ${q.explanation}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    }).sort((a, b) => b.year - a.year);
  }, [selectedExam, selectedTopic, selectedYear, effectivePaper, searchText]);

  const handlePrint = (mode: "questions" | "answer-key") => {
    setPrintMode(mode);
    trackEvent("pyq_print", {
      exam: selectedExam,
      topic: selectedTopic,
      with_answers: mode === "answer-key",
      count: filteredQuestions.length,
    });
    if (typeof window !== "undefined") {
      setTimeout(() => {
        window.print();
      }, 40);
    }
  };

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-3 sm:space-y-5">
      {/* Back Button + Official PDF Links on Right */}
      <div className="flex flex-wrap items-center justify-between gap-2 no-print">
        <Link
          href={activeExamMeta ? `/pyq/${activeExamMeta.id}/` : "/pyq/"}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{activeExamMeta ? `Back to ${activeExamMeta.shortName}` : "Back to PYQ Papers"}</span>
        </Link>
        {isSinglePaperView && officialPrelimsPdfs.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            {officialPrelimsPdfs.map((pdf) => (
              <a
                key={pdf.url}
                href={pdf.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-teal-200 bg-teal-50 hover:bg-teal-100 text-[11px] font-bold text-teal-900 transition-colors"
              >
                <BookOpen className="w-3 h-3 text-teal-700 shrink-0" />
                <span>{pdf.label}</span>
                <ExternalLink className="w-3 h-3 opacity-70 shrink-0" />
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Header Banner */}
      <div className="m-card p-3.5 sm:p-5 space-y-3 no-print">
        <div className="flex items-center justify-between gap-2">
          <div className="space-y-1 min-w-0">
            <h1 className="text-lg sm:text-2xl font-extrabold text-slate-900 tracking-tight truncate">
              {medium === "hi"
                ? isSinglePaperView && activeExamMeta
                  ? `${EXAM_HI_META[activeExamMeta.id].shortName} ${initialYear} प्रारंभिक परीक्षा`
                  : activeExamMeta
                  ? `${EXAM_HI_META[activeExamMeta.id].shortName} विषय-वार PYQs`
                  : "UPSC एवं State PCS विषय-वार PYQs"
                : isSinglePaperView && activeExamMeta
                ? `${activeExamMeta.shortName} ${initialYear} Prelims`
                : activeExamMeta
                ? `${activeExamMeta.shortName} Topic-Wise PYQs`
                : "UPSC & State PCS Topic-Wise PYQs"}
            </h1>
            <p className="text-[11px] font-semibold text-slate-500">
              English Medium
            </p>
            {!isSinglePaperView && (
              <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
                {medium === "hi"
                  ? activeExamMeta
                    ? EXAM_HI_META[activeExamMeta.id].description
                    : "UPSC CSE, UPPCS, BPSC, Haryana PCS (HCS), WBCS और HPAS के विषय-वार प्रश्न पत्रों का ऑनलाइन अभ्यास करें या साफ A4 PDF प्रिंट करें।"
                  : activeExamMeta
                  ? activeExamMeta.description
                  : "Practice topic-wise Previous Year Questions for UPSC CSE, UPPCS, BPSC, Haryana PCS (HCS), WBCS, and HPAS — or save any filtered set as a clean A4 PDF."}
              </p>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {filteredQuestions.length > 0 && (
              <>
                <button
                  type="button"
                  onClick={() => handlePrint("questions")}
                  aria-label="Print Question Paper"
                  title="Print Question Paper (No Answers)"
                  className="shrink-0 h-9 px-2.5 sm:px-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-900 hover:text-white hover:border-slate-900 text-slate-700 inline-flex items-center gap-1.5 text-xs font-bold transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 shrink-0" />
                  <span>Print Paper</span>
                </button>
                <button
                  type="button"
                  onClick={() => handlePrint("answer-key")}
                  aria-label="Print Answer Key"
                  title="Print Official Answer Key"
                  className="shrink-0 h-9 px-2.5 sm:px-3 rounded-xl border border-teal-200 bg-teal-50 hover:bg-teal-700 hover:text-white hover:border-teal-700 text-teal-800 inline-flex items-center gap-1.5 text-xs font-bold transition-colors cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Answer Key</span>
                </button>
              </>
            )}
          </div>
        </div>

        {filteredQuestions.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {isSinglePaperView && paperSplitCounts.gs1 > 0 && paperSplitCounts.csat > 0 && (
              <div className="grid grid-cols-2 sm:inline-flex rounded-xl border border-teal-200 bg-teal-50/70 p-1 text-[11px] font-bold w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setSelectedPaper("gs1")}
                  className={`min-h-[34px] px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                    effectivePaper === "gs1"
                      ? "bg-teal-700 text-white shadow-2xs"
                      : "text-teal-900 hover:bg-teal-100/70"
                  }`}
                >
                  GS Paper-I ({paperSplitCounts.gs1})
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPaper("csat")}
                  className={`min-h-[34px] px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                    effectivePaper === "csat"
                      ? "bg-teal-700 text-white shadow-2xs"
                      : "text-teal-900 hover:bg-teal-100/70"
                  }`}
                >
                  CSAT Paper-II ({paperSplitCounts.csat})
                </button>
              </div>
            )}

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
          {printMode === "answer-key" ? "Official Answer Key" : "Question Paper (Questions Only)"} •{" "}
          {filteredQuestions.length} Questions
        </p>
      </div>

      {/* Print-Only Answer Key Sheet */}
      {printMode === "answer-key" && filteredQuestions.length > 0 && (
        <div className="hidden print:block space-y-3">
          <div className="grid grid-cols-4 gap-2 text-xs">
            {filteredQuestions.map((q, idx) => (
              <div
                key={`key-${q.id}`}
                className="flex items-center justify-between border border-slate-300 rounded px-2.5 py-1.5"
              >
                <span className="font-bold text-slate-900">Q{idx + 1}</span>
                <span className="font-extrabold text-slate-900">
                  {q.answerIndex !== null && q.answerIndex !== undefined
                    ? `(${String.fromCharCode(65 + q.answerIndex)})`
                    : "Pending"}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Questions List */}
      {filteredQuestions.length === 0 ? (
        isSinglePaperView && officialPrelimsPdfs.length > 0 ? null : (
          <div className="m-card p-6 sm:p-8 text-center space-y-2 no-print">
            <p className="text-sm font-bold text-slate-900">No matching questions found</p>
            <p className="text-xs text-slate-500">
              Try clearing your keyword filter or switching to All Topics / All Years.
            </p>
          </div>
        )
      ) : (
        <div className={`space-y-4 ${printMode === "answer-key" ? "print:hidden" : ""}`}>
          {filteredQuestions.map((q, idx) => {
            const examLabel = EXAMS.find((e) => e.id === q.examId)?.shortName || q.examId.toUpperCase();
            const picked = selectedAnswers[q.id];
            const isRevealed = Boolean(revealedIds[q.id]) || picked !== undefined;
            const showAnswerInPrint = "print:hidden";
            const loc = getLocalizedPrelimsQuestion(q, medium);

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
                    <span className="px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200 font-bold">
                      {examLabel} {q.year}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold">
                      {loc.topicLabel}
                    </span>
                    {medium === "hi" && !loc.hasHindiText && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-semibold">
                        हिन्दी PDF में उपलब्ध
                      </span>
                    )}
                  </div>
                  <span className="text-slate-400 font-medium">{q.paper}</span>
                </div>

                <h2 className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed whitespace-pre-line">
                  {loc.question}
                </h2>

                <div className="grid gap-2 sm:grid-cols-2">
                  {loc.options.map((opt, optIdx) => {
                    const letter = String.fromCharCode(65 + optIdx);
                    const hasOfficialKey = q.answerIndex !== null && q.answerIndex !== undefined;
                    const isCorrect = hasOfficialKey && optIdx === q.answerIndex;
                    const isPicked = picked === optIdx;

                    let optionStyle =
                      "border-slate-200 bg-slate-50/60 hover:bg-white text-slate-800";
                    if (isPicked) {
                      optionStyle = !hasOfficialKey
                        ? "border-teal-500 bg-teal-50 text-teal-900 font-semibold"
                        : isCorrect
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
                    <span>
                      {medium === "hi"
                        ? isRevealed
                          ? "उत्तर छिपाएं"
                          : "उत्तर एवं व्याख्या देखें"
                        : isRevealed
                        ? "Hide Answer"
                        : "Show Answer & Explanation"}
                    </span>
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
                      {q.answerIndex !== null && q.answerIndex !== undefined ? (
                        <>
                          {medium === "hi" ? "सही उत्तर:" : "Answer:"} ({String.fromCharCode(65 + q.answerIndex)}){" "}
                          {loc.options[q.answerIndex]}
                        </>
                      ) : medium === "hi" ? (
                        "आधिकारिक उत्तर कुंजी उपलब्ध नहीं / प्रश्न हटाया गया — चिह्नित नहीं"
                      ) : (
                        "Official Answer Key Pending / Question Dropped — Not marked"
                      )}
                    </span>
                  </div>
                  <p className="leading-relaxed text-slate-600">{loc.explanation}</p>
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
    </div>
  );
}
