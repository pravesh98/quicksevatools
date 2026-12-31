"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, XCircle } from "lucide-react";
import {
  CIVIL_SERVICES_EXAMS,
  computePrelimsTotalMarks,
  computeMainsMeritMarks,
  computeFinalMeritMarks,
} from "@/data/civilServicesExams";

export function ExamCompareClient() {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(
    CIVIL_SERVICES_EXAMS.map((e) => e.slug)
  );

  const selectedExams = useMemo(
    () => CIVIL_SERVICES_EXAMS.filter((e) => selectedSlugs.includes(e.slug)),
    [selectedSlugs]
  );

  const toggleSlug = (slug: string) => {
    setSelectedSlugs((prev) => {
      if (prev.includes(slug)) {
        if (prev.length <= 2) return prev; // keep at least 2 exams for comparison
        return prev.filter((s) => s !== slug);
      }
      return [...prev, slug];
    });
  };

  const compareUpscWith = (stateSlug: string) => {
    setSelectedSlugs(["upsc-cse", stateSlug]);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/civil-services-exams/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Exam Directory</span>
        </Link>
        <button
          type="button"
          onClick={() => setSelectedSlugs(CIVIL_SERVICES_EXAMS.map((e) => e.slug))}
          className="text-xs font-bold text-teal-700 hover:underline cursor-pointer"
        >
          Select All 7 Exams
        </button>
      </div>

      {/* Selector & Quick UPSC vs State PCS */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4">
        <div className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
            Select 2 or More Examinations to Compare
          </span>
          <div className="flex flex-wrap gap-2">
            {CIVIL_SERVICES_EXAMS.map((exam) => {
              const active = selectedSlugs.includes(exam.slug);
              return (
                <button
                  key={exam.slug}
                  type="button"
                  onClick={() => toggleSlug(exam.slug)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                    active
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {exam.shortName}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-100">
          <span className="text-[11px] font-bold uppercase tracking-wider text-teal-800 block">
            Quick Compare: UPSC CSE vs Any State PCS
          </span>
          <div className="flex flex-wrap gap-1.5">
            {CIVIL_SERVICES_EXAMS.filter((e) => !e.isCentral).map((st) => (
              <button
                key={st.slug}
                type="button"
                onClick={() => compareUpscWith(st.slug)}
                className="px-2.5 py-1 rounded-lg border border-teal-200 bg-teal-50 hover:bg-teal-100 text-[11px] font-bold text-teal-900 transition-colors cursor-pointer"
              >
                UPSC vs {st.shortName}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Matrix */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-slate-900 text-white">
              <th className="p-3 font-bold min-w-[170px]">Parameter</th>
              {selectedExams.map((exam) => (
                <th key={exam.slug} className="p-3 font-bold min-w-[155px]">
                  <Link
                    href={`/civil-services-exams/${exam.slug}/`}
                    className="hover:underline text-white"
                  >
                    {exam.shortName}
                  </Link>
                  <div className="text-[10px] font-normal text-slate-300">{exam.state}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr>
              <td className="p-3 font-bold text-slate-900">Prelims Papers</td>
              {selectedExams.map((e) => (
                <td key={e.slug} className="p-3 text-slate-700">
                  {e.prelimsPapers.length} ({e.prelimsPapers.map((p) => p.paperCode).join(" + ")})
                </td>
              ))}
            </tr>
            <tr className="bg-slate-50/60">
              <td className="p-3 font-bold text-slate-900">Prelims Marks</td>
              {selectedExams.map((e) => (
                <td key={e.slug} className="p-3 font-semibold text-slate-900">
                  {computePrelimsTotalMarks(e)}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-3 font-bold text-slate-900">CSAT Available</td>
              {selectedExams.map((e) => (
                <td key={e.slug} className="p-3">
                  {e.csatRequired ? (
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Yes
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <XCircle className="w-3.5 h-3.5" /> No separate CSAT
                    </span>
                  )}
                </td>
              ))}
            </tr>
            <tr className="bg-slate-50/60">
              <td className="p-3 font-bold text-slate-900">CSAT Qualifying Status</td>
              {selectedExams.map((e) => (
                <td key={e.slug} className="p-3 text-slate-700">
                  {e.csatQualifying ? "Qualifying (33%)" : "Not applicable"}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-3 font-bold text-slate-900">Mains Papers</td>
              {selectedExams.map((e) => (
                <td key={e.slug} className="p-3 text-slate-700">
                  {e.mainsPapers.length} papers
                </td>
              ))}
            </tr>
            <tr className="bg-slate-50/60">
              <td className="p-3 font-bold text-slate-900">Mains Merit Marks</td>
              {selectedExams.map((e) => (
                <td key={e.slug} className="p-3 font-semibold text-slate-900">
                  {computeMainsMeritMarks(e)}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-3 font-bold text-slate-900">Hindi Requirement</td>
              {selectedExams.map((e) => (
                <td key={e.slug} className="p-3 text-slate-700">
                  {e.hindiPaperRequired ? "Yes (Compulsory)" : "No (Indian Lang / Regional option)"}
                </td>
              ))}
            </tr>
            <tr className="bg-slate-50/60">
              <td className="p-3 font-bold text-slate-900">English Requirement</td>
              {selectedExams.map((e) => (
                <td key={e.slug} className="p-3 text-slate-700">
                  {e.englishPaperRequired ? "Yes" : "Not a separate Mains paper"}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-3 font-bold text-slate-900">Optional Subject</td>
              {selectedExams.map((e) => (
                <td key={e.slug} className="p-3 text-slate-700">
                  {e.optionalSubjectNote}
                </td>
              ))}
            </tr>
            <tr className="bg-slate-50/60">
              <td className="p-3 font-bold text-slate-900">Interview Marks</td>
              {selectedExams.map((e) => (
                <td key={e.slug} className="p-3 font-semibold text-slate-900">
                  {e.interviewMarks}
                  {e.interviewNote ? (
                    <span className="block text-[11px] font-normal text-slate-500">
                      {e.interviewNote}
                    </span>
                  ) : null}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-3 font-bold text-slate-900">Final Merit Marks</td>
              {selectedExams.map((e) => (
                <td key={e.slug} className="p-3 font-extrabold text-teal-800">
                  {computeFinalMeritMarks(e)}
                </td>
              ))}
            </tr>
            <tr className="bg-slate-50/60">
              <td className="p-3 font-bold text-slate-900">State-Specific Syllabus</td>
              {selectedExams.map((e) => (
                <td key={e.slug} className="p-3 text-xs text-slate-700">
                  {e.stateSpecificHighlights[0]}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
