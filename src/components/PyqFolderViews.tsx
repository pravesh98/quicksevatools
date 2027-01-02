"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { FolderOpen, Printer, PlayCircle, FileText, Search, X, ArrowLeft } from "lucide-react";
import {
  EXAMS,
  PYQ_QUESTIONS,
  MAINS_QUESTIONS,
  LAST_PYQ_SYNC_DATE,
  mainsPaperToSlug,
  type ExamId,
  type MainsPaperType,
} from "@/data/pyqData";
import { usePyqMedium, EXAM_HI_META } from "@/data/pyqI18n";

function matchesSmartQuery(haystack: string, query: string): boolean {
  const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return true;
  const normalized = haystack
    .toLowerCase()
    .replace(/\bupsc\s*cse\b/g, "upsc cse ias civil services")
    .replace(/\buppcs\b/g, "uppcs uppsc up pcs")
    .replace(/\bbpsc\b/g, "bpsc bihar pcs 71st 70th 69th")
    .replace(/\bharyana\s*pcs\b/g, "haryana pcs hcs hpsc pcs")
    .replace(/\bwbcs\b/g, "wbcs wbpcs wbpsc west bengal")
    .replace(/\bhpas\b/g, "hpas hppsc himachal pcs")
    .replace(/\bgs-?i\b/g, "gs-i gs1 gs-1")
    .replace(/\bgs-?ii\b/g, "gs-ii gs2 gs-2")
    .replace(/\bgs-?iii\b/g, "gs-iii gs3 gs-3")
    .replace(/\bgs-?iv\b/g, "gs-iv gs4 gs-4 ethics");
  return tokens.every((tok) => normalized.includes(tok));
}

export function PyqExamFoldersGrid() {
  const [query, setQuery] = useState("");
  const [medium, setMedium] = usePyqMedium();
  const isHi = medium === "hi";

  const allPaperHits = useMemo(() => {
    if (!query.trim()) return [];
    const hits: Array<{
      key: string;
      title: string;
      subtitle: string;
      badge: string;
      stage: "Prelims" | "Mains";
      href: string;
      printHref: string;
    }> = [];

    for (const exam of EXAMS) {
      const examQs = PYQ_QUESTIONS.filter((q) => q.examId === exam.id);
      const prelimsYears = Array.from(new Set(examQs.map((q) => q.year)))
        .filter((yr) => examQs.filter((q) => q.year === yr).length >= 5)
        .sort((a, b) => b - a);

      for (const yr of prelimsYears) {
        const yearQs = examQs.filter((q) => q.year === yr);
        const topics = Array.from(new Set(yearQs.map((q) => q.topic))).join(" • ");
        const title = `${exam.shortName} ${yr} Prelims Question Paper`;
        const hay = `${title} ${exam.fullName} ${exam.commission} prelims ${yr} ${topics}`;
        if (matchesSmartQuery(hay, query)) {
          hits.push({
            key: `pre-${exam.id}-${yr}`,
            title,
            subtitle: `Topics: ${topics}`,
            badge: `${exam.shortName} ${yr}`,
            stage: "Prelims",
            href: `/pyq/${exam.id}/${yr}/`,
            printHref: `/pyq/${exam.id}/${yr}/?print=1`,
          });
        }
      }

      const examMains = MAINS_QUESTIONS.filter((q) => q.examId === exam.id);
      const mainsPairs = new Map<string, { year: number; paper: (typeof examMains)[number]["paper"] }>();
      for (const q of examMains) {
        const count = examMains.filter((m) => m.year === q.year && m.paper === q.paper).length;
        if (count >= 5) {
          mainsPairs.set(`${q.year}-${q.paper}`, { year: q.year, paper: q.paper });
        }
      }

      for (const { year: yr, paper } of Array.from(mainsPairs.values()).sort((a, b) => b.year - a.year)) {
        const paperSlug = mainsPaperToSlug(paper);
        const paperQs = examMains.filter((q) => q.year === yr && q.paper === paper);
        const topics = Array.from(new Set(paperQs.map((q) => q.topic))).join(" • ");
        const title = `${exam.shortName} ${yr} Mains ${paper} Paper`;
        const hay = `${title} ${exam.fullName} ${exam.commission} mains ${yr} ${paper} ${topics}`;
        if (matchesSmartQuery(hay, query)) {
          hits.push({
            key: `mains-${exam.id}-${yr}-${paperSlug}`,
            title,
            subtitle: topics ? `Topics: ${topics}` : "Official Mains Paper PDF",
            badge: `${exam.shortName} ${yr} • ${paper}`,
            stage: "Mains",
            href: `/pyq/${exam.id}/mains/${yr}/${paperSlug}/`,
            printHref: `/pyq/${exam.id}/mains/${yr}/${paperSlug}/?print=1`,
          });
        }
      }
    }
    return hits;
  }, [query]);

  return (
    <div className="space-y-3 sm:space-y-5">
      <div className="flex items-center justify-between gap-2">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{isHi ? "होम पर वापस" : "Back to Home"}</span>
        </Link>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-teal-800">
            UPSC &amp; State PCS • English Medium
          </span>
          <span className="text-[11px] font-semibold text-slate-500">
            Synced: {LAST_PYQ_SYNC_DATE}
          </span>
        </div>
        <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Previous Year Question Papers
        </h1>
        <div className="pt-2">
          <div className="relative max-w-xl">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isHi
                  ? "वर्ष, परीक्षा या पेपर से खोजें (जैसे 2026, UPSC GS-2, BPSC 2023)..."
                  : "Smart search by year, exam, or paper (e.g. 2026, UPSC GS-2, BPSC 2023, Essay)..."
              }
              aria-label="Search PYQ papers by year, exam, or paper name"
              className="w-full min-h-[44px] pl-10 pr-10 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-teal-600"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {query.trim() ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span className="font-bold uppercase tracking-wider">
              Matching Papers ({allPaperHits.length})
            </span>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="font-semibold text-teal-700 hover:underline"
            >
              Show All 6 Exams
            </button>
          </div>
          {allPaperHits.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center space-y-1">
              <p className="text-sm font-bold text-slate-900">No papers matched &ldquo;{query}&rdquo;</p>
              <p className="text-xs text-slate-500">
                Try searching a year like 2026, 2024, an exam like UPSC, UPPCS, BPSC, or GS-1 / GS-2 / Essay.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {allPaperHits.map((hit) => (
                <div
                  key={hit.key}
                  className="group relative rounded-2xl border border-slate-200 bg-white hover:border-teal-400 hover:shadow-md p-4 sm:p-5 shadow-xs transition-all flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-white text-xs font-bold ${
                          hit.stage === "Mains" ? "bg-indigo-700" : "bg-slate-900"
                        }`}
                      >
                        {hit.badge}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">{hit.stage}</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-teal-700 transition-colors">
                      <Link href={hit.href} className="after:absolute after:inset-0 focus:outline-none">
                        {hit.title}
                      </Link>
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-1">{hit.subtitle}</p>
                  </div>
                  <div className="relative z-10 grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-100">
                    <Link
                      href={hit.printHref}
                      rel="nofollow"
                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs sm:text-sm font-bold transition-colors"
                    >
                      <Printer className="w-4 h-4 text-teal-700 shrink-0" />
                      <span>Download PDF</span>
                    </Link>
                    <Link
                      href={hit.href}
                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold transition-colors"
                    >
                      <PlayCircle className="w-4 h-4 text-teal-400 shrink-0" />
                      <span>Open Paper</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {EXAMS.map((exam) => {
          const examQuestions = PYQ_QUESTIONS.filter((q) => q.examId === exam.id);
          const examMains = MAINS_QUESTIONS.filter((q) => q.examId === exam.id);
          const years = Array.from(new Set(examQuestions.map((q) => q.year)))
            .filter((yr) => examQuestions.filter((q) => q.year === yr).length >= 5)
            .sort((a, b) => b - a);
          const mainsYears = Array.from(new Set(examMains.map((q) => q.year)))
            .filter((yr) => examMains.filter((q) => q.year === yr).length >= 5)
            .sort((a, b) => b - a);
          if (years.length === 0 && mainsYears.length === 0) return null;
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
                      {years.length} {isHi ? "प्रारंभिक" : "Prelims"}
                    </span>
                    {mainsYears.length > 0 && (
                      <span className="text-[11px] font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-full">
                        {mainsYears.length} {isHi ? "मुख्य" : "Mains"}
                      </span>
                    )}
                  </div>
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900 group-hover:text-teal-700 transition-colors">
                    {isHi ? EXAM_HI_META[exam.id].shortName : exam.shortName}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                    {isHi ? EXAM_HI_META[exam.id].fullName : exam.commission}
                  </p>
                </div>
                {latestYear && oldestYear && (
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold text-slate-600 pt-0.5">
                    <span>
                      Latest: <strong className="text-slate-900">{latestYear}</strong>
                    </span>
                    <span className="text-slate-300">•</span>
                    <span>
                      Oldest: <strong className="text-slate-900">{oldestYear}</strong>
                    </span>
                  </div>
                )}
              </div>
            </Link>
          );
        })}
        </div>
      )}
    </div>
  );
}

export function ExamYearsFolderView({ examId }: { examId: ExamId }) {
  const [query, setQuery] = useState("");
  const [stageFilter, setStageFilter] = useState<"all" | "prelims" | "mains" | "optional">("all");
  const [prelimsPaperFilter, setPrelimsPaperFilter] = useState<"all" | "gs1" | "csat">("all");
  const [yearFilter, setYearFilter] = useState<number | "all">("all");
  const [mainsPaperFilter, setMainsPaperFilter] = useState<MainsPaperType | "all">("all");
  const [optionalPaperFilter, setOptionalPaperFilter] = useState<MainsPaperType | "all">("all");
  const [medium, setMedium] = usePyqMedium();
  const isHi = medium === "hi";
  const exam = EXAMS.find((e) => e.id === examId);
  if (!exam) return null;

  const isOptionalPaper = (paperName: MainsPaperType) =>
    paperName === "PSIR-I" || paperName === "PSIR-II";

  const examQuestions = PYQ_QUESTIONS.filter((q) => q.examId === exam.id);
  const years = Array.from(new Set(examQuestions.map((q) => q.year)))
    .filter((yr) => examQuestions.filter((q) => q.year === yr).length >= 5)
    .sort((a, b) => b - a);
  const examMainsAll = MAINS_QUESTIONS.filter((q) => q.examId === exam.id);
  const examMains = examMainsAll.filter((q) => !isOptionalPaper(q.paper));
  const examOptionals = examMainsAll.filter((q) => isOptionalPaper(q.paper));

  const mainsYears = Array.from(new Set(examMains.map((q) => q.year)))
    .filter((yr) => examMains.filter((q) => q.year === yr).length >= 5)
    .sort((a, b) => b - a);
  const optionalYears = Array.from(new Set(examOptionals.map((q) => q.year)))
    .filter((yr) => examOptionals.filter((q) => q.year === yr).length >= 5)
    .sort((a, b) => b - a);

  const allExamYears = Array.from(new Set([...years, ...mainsYears, ...optionalYears])).sort((a, b) => b - a);

  const MAINS_ORDER: MainsPaperType[] = ["GS-I", "GS-II", "GS-III", "GS-IV", "GS-V", "GS-VI", "Essay", "PSIR-I", "PSIR-II"];
  const availableMainsPapers = Array.from(new Set(examMains.map((q) => q.paper))).sort(
    (a, b) => MAINS_ORDER.indexOf(a) - MAINS_ORDER.indexOf(b)
  );
  const availableOptionalPapers = Array.from(new Set(examOptionals.map((q) => q.paper))).sort(
    (a, b) => MAINS_ORDER.indexOf(a) - MAINS_ORDER.indexOf(b)
  );

  const filteredPrelimsYears =
    stageFilter === "mains" || stageFilter === "optional"
      ? []
      : years.filter((yr) => {
          if (yearFilter !== "all" && yr !== yearFilter) return false;
          const yearQs = examQuestions.filter((q) => q.year === yr);
          if (yearQs.length < 5) return false;
          if (prelimsPaperFilter === "csat") {
            const hasCsatQ = yearQs.some((q) => q.paper.toLowerCase().includes("csat"));
            if (!hasCsatQ) return false;
          }
          if (prelimsPaperFilter === "gs1") {
            const hasGs1Q = yearQs.some((q) => !q.paper.toLowerCase().includes("csat"));
            if (!hasGs1Q) return false;
          }
          const topics = Array.from(new Set(yearQs.map((q) => q.topic))).join(" ");
          const paperName = yearQs[0]?.paper || "Prelims GS Paper";
          return matchesSmartQuery(
            `${exam.shortName} ${yr} prelims ${paperName} ${topics}`,
            query
          );
        });

  const filteredMainsCards =
    stageFilter === "prelims" || stageFilter === "optional"
      ? []
      : mainsYears.flatMap((yr) => {
          if (yearFilter !== "all" && yr !== yearFilter) return [];
          const yearMains = examMains.filter((q) => q.year === yr);
          const papers = Array.from(new Set(yearMains.map((q) => q.paper)));
          return papers
            .filter((paperName) => {
              if (mainsPaperFilter !== "all" && paperName !== mainsPaperFilter) return false;
              const paperQs = yearMains.filter((q) => q.paper === paperName);
              if (paperQs.length < 5) return false;
              const topics = Array.from(new Set(paperQs.map((q) => q.topic))).join(" ");
              return matchesSmartQuery(
                `${exam.shortName} ${yr} mains ${paperName} ${topics}`,
                query
              );
            })
            .map((paperName) => ({
              yr,
              paperName,
              paperQs: yearMains.filter((q) => q.paper === paperName),
              paperSlug: mainsPaperToSlug(paperName),
            }));
        });

  const filteredOptionalCards =
    stageFilter === "prelims" || stageFilter === "mains"
      ? []
      : optionalYears.flatMap((yr) => {
          if (yearFilter !== "all" && yr !== yearFilter) return [];
          const yearOptionals = examOptionals.filter((q) => q.year === yr);
          const papers = Array.from(new Set(yearOptionals.map((q) => q.paper)));
          return papers
            .filter((paperName) => {
              if (optionalPaperFilter !== "all" && paperName !== optionalPaperFilter) return false;
              const paperQs = yearOptionals.filter((q) => q.paper === paperName);
              if (paperQs.length < 5) return false;
              const topics = Array.from(new Set(paperQs.map((q) => q.topic))).join(" ");
              return matchesSmartQuery(
                `${exam.shortName} ${yr} optional mains ${paperName} ${topics}`,
                query
              );
            })
            .map((paperName) => ({
              yr,
              paperName,
              paperQs: yearOptionals.filter((q) => q.paper === paperName),
              paperSlug: mainsPaperToSlug(paperName),
            }));
        });

  return (
    <div className="space-y-3 sm:space-y-5">
      <div className="flex items-center justify-between gap-2">
        <Link
          href="/pyq/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{isHi ? "सभी परीक्षाओं पर वापस" : "Back to PYQ Papers"}</span>
        </Link>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-6 shadow-xs space-y-3">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-teal-800 truncate">
            {exam.latestCycle} • English Medium
          </span>
          <h1 className="text-lg sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
            {exam.shortName} Papers{" "}
            <span className="text-slate-500 font-bold text-sm sm:text-xl">
              {optionalYears.length > 0 ? "(Prelims, Mains & Optional)" : "(Prelims & Mains)"}
            </span>
          </h1>
        </div>

        <div className="space-y-2 pt-0.5">
          {/* 1. Stage Filter: All Papers, Prelims, Mains, Optional */}
          <div className={`grid ${optionalYears.length > 0 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"} sm:inline-flex gap-1.5 sm:gap-2 rounded-xl bg-slate-100/80 p-1 sm:bg-transparent sm:p-0`}>
            {(
              [
                { id: "all", label: isHi ? "सभी पेपर" : "All Papers" },
                { id: "prelims", label: `${isHi ? "प्रारंभिक" : "Prelims"} (${years.length})` },
                { id: "mains", label: `${isHi ? "मुख्य" : "Mains"} (${mainsYears.length})` },
                ...(optionalYears.length > 0
                  ? [{ id: "optional" as const, label: `${isHi ? "वैकल्पिक" : "Optional"} (${optionalYears.length})` }]
                  : []),
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setStageFilter(tab.id);
                  if (tab.id === "prelims") {
                    setMainsPaperFilter("all");
                    setOptionalPaperFilter("all");
                  }
                  if (tab.id === "mains") {
                    setPrelimsPaperFilter("all");
                    setOptionalPaperFilter("all");
                  }
                  if (tab.id === "optional") {
                    setPrelimsPaperFilter("all");
                    setMainsPaperFilter("all");
                  }
                }}
                className={`min-h-[36px] px-2 sm:px-3.5 py-1.5 rounded-lg sm:rounded-full text-[11px] sm:text-xs font-bold sm:border transition-colors cursor-pointer truncate ${
                  stageFilter === tab.id
                    ? "bg-slate-900 text-white sm:border-slate-900 shadow-2xs"
                    : "text-slate-700 sm:bg-slate-50 sm:border-slate-200 hover:bg-white sm:hover:bg-slate-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* 2. Contextual Paper Filter (only shown when Prelims or Mains tab is active) */}
          {stageFilter === "prelims" && (
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", label: "All Prelims" },
                  { id: "gs1", label: "GS Paper-I" },
                  { id: "csat", label: "CSAT (Paper-II)" },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPrelimsPaperFilter(item.id)}
                  className={`shrink-0 px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-semibold border transition-colors cursor-pointer ${
                    prelimsPaperFilter === item.id
                      ? "bg-teal-700 text-white border-teal-700"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-teal-50"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {stageFilter === "mains" && availableMainsPapers.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setMainsPaperFilter("all")}
                className={`shrink-0 px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-semibold border transition-colors cursor-pointer ${
                  mainsPaperFilter === "all"
                    ? "bg-indigo-700 text-white border-indigo-700"
                    : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-indigo-50"
                }`}
              >
                All
              </button>
              {availableMainsPapers.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setMainsPaperFilter(p)}
                  className={`shrink-0 px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-semibold border transition-colors cursor-pointer ${
                    mainsPaperFilter === p
                      ? "bg-indigo-700 text-white border-indigo-700"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-indigo-50"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          )}

          {stageFilter === "optional" && availableOptionalPapers.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setOptionalPaperFilter("all")}
                className={`shrink-0 px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-semibold border transition-colors cursor-pointer ${
                  optionalPaperFilter === "all"
                    ? "bg-purple-700 text-white border-purple-700"
                    : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-purple-50"
                }`}
              >
                All
              </button>
              {availableOptionalPapers.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setOptionalPaperFilter(p)}
                  className={`shrink-0 px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-semibold border transition-colors cursor-pointer ${
                    optionalPaperFilter === p
                      ? "bg-purple-700 text-white border-purple-700"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-purple-50"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          )}

          {/* 3. Search + Year Dropdown (single clean row) */}
          <div className="flex items-center gap-2 max-w-2xl">
            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${exam.shortName} (Polity, 2026)...`}
                aria-label={`Search ${exam.shortName} papers`}
                className="w-full min-h-[40px] pl-9 pr-8 py-1.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-teal-600"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <select
              value={yearFilter === "all" ? "all" : String(yearFilter)}
              onChange={(e) => setYearFilter(e.target.value === "all" ? "all" : Number(e.target.value))}
              aria-label="Filter by year"
              className="shrink-0 min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 focus:bg-white focus:outline-none focus:border-teal-600 cursor-pointer"
            >
              <option value="all">All Years</option>
              {allExamYears.map((yr) => (
                <option key={yr} value={String(yr)}>
                  {yr}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Prelims Question Papers */}
      {filteredPrelimsYears.length > 0 && (
      <div className="space-y-3">
        <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
          Prelims Question Papers ({filteredPrelimsYears.length})
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {filteredPrelimsYears.map((yr) => {
            const yearQs = examQuestions.filter((q) => q.year === yr);
            const csatQs = yearQs.filter((q) => q.paper.toLowerCase().includes("csat"));
            const gs1Qs = yearQs.filter((q) => !q.paper.toLowerCase().includes("csat"));
            const activeQs =
              prelimsPaperFilter === "csat" ? csatQs : prelimsPaperFilter === "gs1" ? gs1Qs : yearQs;
            const paperName =
              prelimsPaperFilter === "csat"
                ? "CSAT"
                : prelimsPaperFilter === "gs1"
                ? "GS-I"
                : csatQs.length > 0 && gs1Qs.length > 0
                ? "GS-I / CSAT"
                : gs1Qs.length > 0
                ? "GS-I"
                : "CSAT";
            const targetHref =
              prelimsPaperFilter === "csat" ? `/pyq/${exam.id}/${yr}/?paper=csat` : `/pyq/${exam.id}/${yr}/`;
            return (
              <Link
                key={yr}
                href={targetHref}
                className="group rounded-2xl border border-slate-200 bg-white hover:border-teal-400 hover:shadow-md p-4 sm:p-5 shadow-xs transition-all flex flex-col justify-between gap-2.5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="shrink-0 whitespace-nowrap px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-[11px] font-bold">
                      {yr}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 truncate text-right">
                      {paperName}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-teal-700 transition-colors leading-snug">
                    {yr} {prelimsPaperFilter === "csat" ? "CSAT (Paper-II)" : "Prelims Question Paper"}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {activeQs.length} {activeQs.length === 1 ? "Question" : "Questions"}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
      )}

      {/* Mains Question Papers (Separate Card per Paper: GS-I, GS-II, GS-III, GS-IV, Essay) */}
      {filteredMainsCards.length > 0 && (
        <div className="space-y-3 pt-2">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
            Mains Question Papers ({filteredMainsCards.length})
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {filteredMainsCards.map(({ yr, paperName, paperQs, paperSlug }) => (
              <Link
                key={`mains-${yr}-${paperSlug}`}
                href={`/pyq/${exam.id}/mains/${yr}/${paperSlug}/`}
                className="group rounded-2xl border border-indigo-200/80 bg-white hover:border-indigo-400 hover:shadow-md p-4 sm:p-5 shadow-xs transition-all flex flex-col justify-between gap-2.5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="shrink-0 whitespace-nowrap px-2.5 py-0.5 rounded-full bg-indigo-700 text-white text-[11px] font-bold">
                      {yr} • {paperName}
                    </span>
                    <span className="text-[11px] font-semibold text-indigo-700 shrink-0">Mains</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-indigo-700 transition-colors">
                    {yr} Mains {paperName}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {paperQs.length > 0
                      ? `${paperQs.length} ${paperQs.length === 1 ? "Question" : "Questions"}`
                      : `Official ${exam.shortName} ${yr} Mains ${paperName} PDF`}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Optional Question Papers (Separate Card per Paper: PSIR-I, PSIR-II, etc.) */}
      {filteredOptionalCards.length > 0 && (
        <div className="space-y-3 pt-2">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
            Optional Question Papers ({filteredOptionalCards.length})
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {filteredOptionalCards.map(({ yr, paperName, paperQs, paperSlug }) => (
              <Link
                key={`optional-${yr}-${paperSlug}`}
                href={`/pyq/${exam.id}/mains/${yr}/${paperSlug}/`}
                className="group rounded-2xl border border-purple-200/80 bg-white hover:border-purple-400 hover:shadow-md p-4 sm:p-5 shadow-xs transition-all flex flex-col justify-between gap-2.5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="shrink-0 whitespace-nowrap px-2.5 py-0.5 rounded-full bg-purple-700 text-white text-[11px] font-bold">
                      {yr} • {paperName}
                    </span>
                    <span className="text-[11px] font-semibold text-purple-700 shrink-0">Optional</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-purple-700 transition-colors">
                    {yr} Optional {paperName}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {paperQs.length > 0
                      ? `${paperQs.length} ${paperQs.length === 1 ? "Question" : "Questions"}`
                      : `Official ${exam.shortName} ${yr} Optional ${paperName} PDF`}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {filteredPrelimsYears.length === 0 && filteredMainsCards.length === 0 && filteredOptionalCards.length === 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center space-y-2">
          <p className="text-sm font-bold text-slate-900">No matching papers for this selection</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setStageFilter("all");
              setPrelimsPaperFilter("all");
              setYearFilter("all");
              setMainsPaperFilter("all");
              setOptionalPaperFilter("all");
            }}
            className="text-xs font-bold text-teal-700 hover:underline"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
