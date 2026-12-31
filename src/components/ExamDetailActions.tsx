"use client";

import { useState } from "react";
import { Printer, Download, Link2, Check } from "lucide-react";
import type { CivilServiceExam } from "@/data/civilServicesExams";
import {
  computePrelimsTotalMarks,
  computeMainsMeritMarks,
  computeFinalMeritMarks,
} from "@/data/civilServicesExams";

export function ExamDetailActions({ exam }: { exam: CivilServiceExam }) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    if (typeof window === "undefined") return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const handleDownloadSummary = () => {
    const lines = [
      `${exam.fullName} (${exam.shortName})`,
      `Commission: ${exam.commission}`,
      `Aliases: ${exam.aliases.join(", ")}`,
      `Stages: ${exam.stages.join(" -> ")}`,
      "",
      `PRELIMS (Total: ${computePrelimsTotalMarks(exam)} marks)`,
      ...exam.prelimsPapers.map(
        (p) =>
          `- ${p.paperCode}: ${p.subject} | ${p.marks} marks | ${p.meritStatus}${
            p.duration ? ` | ${p.duration}` : ""
          }`
      ),
      `Note: ${exam.prelimsQualifyingNote}`,
      "",
      `MAINS (Merit Total: ${computeMainsMeritMarks(exam)} marks)`,
      ...exam.mainsPapers.map(
        (p) => `- ${p.paperCode}: ${p.subject} | ${p.marks} marks | ${p.meritStatus}`
      ),
      "",
      `INTERVIEW (${exam.interviewName}): ${exam.interviewMarks} marks`,
      `FINAL MERIT: ${computeFinalMeritMarks(exam)} marks (${exam.finalMeritNote})`,
      "",
      `Official Source: ${exam.officialSources.commissionUrl}`,
      `Last Verified: ${exam.officialSources.lastVerifiedAt}`,
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${exam.slug}-exam-pattern.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-wrap items-center gap-2 no-print">
      <button
        type="button"
        onClick={handleCopyLink}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-800 cursor-pointer"
      >
        {copied ? (
          <Check className="w-3.5 h-3.5 text-emerald-600" />
        ) : (
          <Link2 className="w-3.5 h-3.5 text-teal-700" />
        )}
        <span>{copied ? "Copied!" : "Copy Link"}</span>
      </button>
      <button
        type="button"
        onClick={handlePrint}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-800 cursor-pointer"
      >
        <Printer className="w-3.5 h-3.5 text-teal-700" />
        <span>Print Pattern</span>
      </button>
      <button
        type="button"
        onClick={handleDownloadSummary}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
      >
        <Download className="w-3.5 h-3.5 text-teal-400" />
        <span>Download Summary</span>
      </button>
    </div>
  );
}
