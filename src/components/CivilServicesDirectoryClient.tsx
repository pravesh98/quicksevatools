"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  X,
  ArrowRight,
  Scale,
  BookOpen,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import {
  CIVIL_SERVICES_EXAMS,
  COMMON_SYLLABUS_MATRIX,
  computePrelimsTotalMarks,
  computeMainsMeritMarks,
  computeFinalMeritMarks,
} from "@/data/civilServicesExams";

export function CivilServicesDirectoryClient() {
  const [query, setQuery] = useState("");
  const [govFilter, setGovFilter] = useState<"all" | "central" | "state">("all");
  const [stateFilter, setStateFilter] = useState<string>("all");
  const [optionalFilter, setOptionalFilter] = useState<"all" | "yes" | "no">("all");
  const [csatFilter, setCsatFilter] = useState<"all" | "yes" | "no">("all");
  const [hindiFilter, setHindiFilter] = useState<"all" | "yes" | "no">("all");
  const [stageCountFilter, setStageCountFilter] = useState<string>("all");

  const states = useMemo(
    () => Array.from(new Set(CIVIL_SERVICES_EXAMS.map((e) => e.state))),
    []
  );

  const filteredExams = useMemo(() => {
    const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return CIVIL_SERVICES_EXAMS.filter((exam) => {
      if (govFilter === "central" && !exam.isCentral) return false;
      if (govFilter === "state" && exam.isCentral) return false;
      if (stateFilter !== "all" && exam.state !== stateFilter) return false;
      if (optionalFilter === "yes" && !exam.optionalSubjectRequired) return false;
      if (optionalFilter === "no" && exam.optionalSubjectRequired) return false;
      if (csatFilter === "yes" && !exam.csatRequired) return false;
      if (csatFilter === "no" && exam.csatRequired) return false;
      if (hindiFilter === "yes" && !exam.hindiPaperRequired) return false;
      if (hindiFilter === "no" && exam.hindiPaperRequired) return false;
      if (stageCountFilter !== "all" && String(exam.stages.length) !== stageCountFilter) {
        return false;
      }
      if (tokens.length > 0) {
        const hay = [
          exam.fullName,
          exam.shortName,
          exam.commission,
          exam.state,
          ...exam.aliases,
          ...exam.aliasSlugs,
          ...exam.stateSpecificHighlights,
        ]
          .join(" ")
          .toLowerCase();
        return tokens.every((tok) => hay.includes(tok));
      }
      return true;
    });
  }, [
    query,
    govFilter,
    stateFilter,
    optionalFilter,
    csatFilter,
    hindiFilter,
    stageCountFilter,
  ]);

  const resetFilters = () => {
    setQuery("");
    setGovFilter("all");
    setStateFilter("all");
    setOptionalFilter("all");
    setCsatFilter("all");
    setHindiFilter("all");
    setStageCountFilter("all");
  };

  return (
    <div className="space-y-6">
      {/* Search & Filter Panel */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by exam or alias (e.g. IAS, UPPCS, UP PSC, HCS, WBPCS, JPSC, Bihar PCS, RAS)..."
              aria-label="Search civil services exams by name or alias"
              className="w-full min-h-[44px] pl-10 pr-10 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-teal-600"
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
          <Link
            href="/civil-services-exams/compare/"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shrink-0 transition-colors"
          >
            <Scale className="w-4 h-4 text-teal-400" />
            <span>Compare UPSC vs State PCS</span>
          </Link>
        </div>

        {/* Filter Controls */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          <select
            value={govFilter}
            onChange={(e) => setGovFilter(e.target.value as "all" | "central" | "state")}
            aria-label="Filter by Central or State"
            className="min-h-[38px] px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700"
          >
            <option value="all">Central &amp; State (All)</option>
            <option value="central">Central (UPSC)</option>
            <option value="state">State PCS (6)</option>
          </select>

          <select
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
            aria-label="Filter by State"
            className="min-h-[38px] px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700"
          >
            <option value="all">All States</option>
            {states.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <select
            value={optionalFilter}
            onChange={(e) => setOptionalFilter(e.target.value as "all" | "yes" | "no")}
            aria-label="Filter by Optional Subject"
            className="min-h-[38px] px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700"
          >
            <option value="all">Optional: Any</option>
            <option value="yes">Optional Required</option>
            <option value="no">No Optional Subject</option>
          </select>

          <select
            value={csatFilter}
            onChange={(e) => setCsatFilter(e.target.value as "all" | "yes" | "no")}
            aria-label="Filter by CSAT Requirement"
            className="min-h-[38px] px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700"
          >
            <option value="all">CSAT: Any</option>
            <option value="yes">CSAT Required</option>
            <option value="no">No Separate CSAT</option>
          </select>

          <select
            value={hindiFilter}
            onChange={(e) => setHindiFilter(e.target.value as "all" | "yes" | "no")}
            aria-label="Filter by Hindi Paper"
            className="min-h-[38px] px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700"
          >
            <option value="all">Hindi Paper: Any</option>
            <option value="yes">Hindi Paper Required</option>
            <option value="no">No Compulsory Hindi</option>
          </select>

          <select
            value={stageCountFilter}
            onChange={(e) => setStageCountFilter(e.target.value)}
            aria-label="Filter by Examination Stages"
            className="min-h-[38px] px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700"
          >
            <option value="all">Stages: All (3-Stage)</option>
            <option value="3">3 Stages (Pre + Mains + Interview)</option>
          </select>
        </div>

        {(query ||
          govFilter !== "all" ||
          stateFilter !== "all" ||
          optionalFilter !== "all" ||
          csatFilter !== "all" ||
          hindiFilter !== "all" ||
          stageCountFilter !== "all") && (
          <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
            <span>
              Showing <strong>{filteredExams.length}</strong> of {CIVIL_SERVICES_EXAMS.length}{" "}
              examinations
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="font-semibold text-teal-700 hover:underline cursor-pointer"
            >
              Reset all filters
            </button>
          </div>
        )}
      </section>

      {/* 7 Examination Cards */}
      {filteredExams.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-2">
          <p className="text-sm font-bold text-slate-800">No examinations matched your filters.</p>
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-semibold text-teal-700 hover:underline cursor-pointer"
          >
            Show all 7 Civil Services Examinations
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredExams.map((exam) => {
            const prelimsTotal = computePrelimsTotalMarks(exam);
            const mainsMerit = computeMainsMeritMarks(exam);
            const finalMerit = computeFinalMeritMarks(exam);
            const isVerified = exam.officialSources.verificationStatus === "Verified";

            return (
              <article
                key={exam.examId}
                className="rounded-2xl border border-slate-200 bg-white hover:border-teal-400 hover:shadow-md p-4 sm:p-5 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="shrink-0 whitespace-nowrap px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-[11px] font-bold">
                      {exam.shortName}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        exam.isCentral
                          ? "bg-teal-50 text-teal-800 border border-teal-200"
                          : "bg-indigo-50 text-indigo-800 border border-indigo-200"
                      }`}
                    >
                      {exam.isCentral ? "Central Govt" : `${exam.state} State`}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                      <Link
                        href={`/civil-services-exams/${exam.slug}/`}
                        className="hover:text-teal-700 transition-colors"
                      >
                        {exam.fullName}
                      </Link>
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">{exam.commission}</p>
                    <p className="text-[11px] text-slate-600 mt-1">
                      <span className="font-semibold">Aliases:</span> {exam.aliases.join(", ")}
                    </p>
                  </div>

                  {/* Marks Summary Grid */}
                  <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-50 border border-slate-200/80 p-2.5 text-xs">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-slate-500 block">
                        Prelims Marks
                      </span>
                      <strong className="text-slate-900">{prelimsTotal}</strong>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-slate-500 block">
                        Mains Merit
                      </span>
                      <strong className="text-slate-900">{mainsMerit}</strong>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-slate-500 block">
                        Interview
                      </span>
                      <strong className="text-slate-900">{exam.interviewMarks}</strong>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-slate-500 block">
                        Final Merit
                      </span>
                      <strong className="text-teal-800">{finalMerit}</strong>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                      {exam.stages.length} Stages
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md ${
                        exam.optionalSubjectRequired
                          ? "bg-amber-50 text-amber-800 border border-amber-200"
                          : "bg-emerald-50 text-emerald-800 border border-emerald-200"
                      }`}
                    >
                      {exam.optionalSubjectRequired ? "Optional Included" : "No Optional"}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md ${
                        isVerified
                          ? "bg-teal-50 text-teal-800"
                          : "bg-amber-50 text-amber-800"
                      }`}
                    >
                      {isVerified ? (
                        <ShieldCheck className="w-3 h-3" />
                      ) : (
                        <AlertCircle className="w-3 h-3" />
                      )}
                      {exam.officialSources.verificationStatus}
                    </span>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                  <Link
                    href={`/civil-services-exams/${exam.slug}/`}
                    className="min-h-[40px] inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
                  >
                    <span>View Pattern</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href={`/civil-services-exams/${exam.slug}/#syllabus`}
                    className="min-h-[40px] inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-bold transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-teal-700" />
                    <span>View Syllabus</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* UPSC vs State PCS - Common Syllabus & Preparation Overlap */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs space-y-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-teal-800">
            Preparation Strategy
          </span>
          <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900">
            UPSC vs State PCS — Common Syllabus &amp; Preparation Overlap
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Subject-by-subject mapping showing core papers shared with UPSC CSE alongside
            state-specific additions required for each commission.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="p-2.5 font-bold whitespace-nowrap">Subject</th>
                <th className="p-2.5 font-bold whitespace-nowrap">UPSC CSE</th>
                <th className="p-2.5 font-bold whitespace-nowrap">UPPCS</th>
                <th className="p-2.5 font-bold whitespace-nowrap">HCS</th>
                <th className="p-2.5 font-bold whitespace-nowrap">WBCS</th>
                <th className="p-2.5 font-bold whitespace-nowrap">JPSC</th>
                <th className="p-2.5 font-bold whitespace-nowrap">BPSC</th>
                <th className="p-2.5 font-bold whitespace-nowrap">RPSC RAS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {COMMON_SYLLABUS_MATRIX.map((row) => (
                <tr key={row.subject} className="hover:bg-slate-50">
                  <td className="p-2.5 font-bold text-slate-900 whitespace-nowrap">
                    {row.subject}
                  </td>
                  <td className="p-2.5 text-slate-700">{row.upsc}</td>
                  <td className="p-2.5 text-slate-700">{row.uppcs}</td>
                  <td className="p-2.5 text-slate-700">{row.hcs}</td>
                  <td className="p-2.5 text-slate-700">{row.wbcs}</td>
                  <td className="p-2.5 text-slate-700">{row.jpsc}</td>
                  <td className="p-2.5 text-slate-700">{row.bpsc}</td>
                  <td className="p-2.5 text-slate-700">{row.ras}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Additional Preparation Required After UPSC */}
        <div className="space-y-2.5 pt-2">
          <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
            Additional Preparation Required After UPSC CSE
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CIVIL_SERVICES_EXAMS.filter((e) => !e.isCentral).map((exam) => (
              <div
                key={exam.examId}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-slate-900">
                    {exam.shortName} ({exam.state})
                  </span>
                  <Link
                    href={`/civil-services-exams/${exam.slug}/`}
                    className="text-[11px] font-semibold text-teal-700 hover:underline inline-flex items-center gap-0.5"
                  >
                    Details <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {exam.additionalPrepAfterUpsc}
                </p>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />
            <span>
              Methodology note: Overlap is mapped directly from official subject headings and paper
              structures without artificial percentage estimates.
            </span>
          </p>
        </div>
      </section>
    </div>
  );
}
