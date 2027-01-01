import Link from "next/link";
import {
  ArrowLeft,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
  BookOpen,
  Scale,
  CheckCircle2,
} from "lucide-react";
import {
  CIVIL_SERVICES_EXAMS,
  computePrelimsTotalMarks,
  computePrelimsMeritMarks,
  computeMainsWrittenTotalMarks,
  computeMainsMeritMarks,
  computeMainsQualifyingExcludedMarks,
  computeFinalMeritMarks,
  type CivilServiceExam,
} from "@/data/civilServicesExams";
import { ExamDetailActions } from "@/components/ExamDetailActions";
import { getExamH1, getExamPyqStages } from "@/lib/civilServicesSeo";

function StatusBadge({ label, variant }: { label: string; variant: string }) {
  const styles: Record<string, string> = {
    Merit: "bg-emerald-50 text-emerald-800 border-emerald-200",
    Qualifying: "bg-amber-50 text-amber-800 border-amber-200",
    Objective: "bg-sky-50 text-sky-800 border-sky-200",
    Descriptive: "bg-indigo-50 text-indigo-800 border-indigo-200",
    "Objective / Descriptive": "bg-purple-50 text-purple-800 border-purple-200",
    Optional: "bg-rose-50 text-rose-800 border-rose-200",
    Compulsory: "bg-slate-100 text-slate-700 border-slate-200",
  };
  return (
    <span
      className={`inline-block px-2 py-0.5 rounded-md border text-[10px] font-bold whitespace-nowrap ${
        styles[variant] || "bg-slate-100 text-slate-700 border-slate-200"
      }`}
    >
      {label}
    </span>
  );
}

export function ExamDetailView({ exam }: { exam: CivilServiceExam }) {
  const prelimsTotal = computePrelimsTotalMarks(exam);
  const prelimsMerit = computePrelimsMeritMarks(exam);
  const mainsWrittenTotal = computeMainsWrittenTotalMarks(exam);
  const mainsMerit = computeMainsMeritMarks(exam);
  const mainsExcluded = computeMainsQualifyingExcludedMarks(exam);
  const finalMerit = computeFinalMeritMarks(exam);
  const isVerified = exam.officialSources.verificationStatus === "Verified";

  const relatedExams = CIVIL_SERVICES_EXAMS.filter((e) => e.slug !== exam.slug).slice(0, 4);

  return (
    <div className="space-y-6">
      {/* 1. Breadcrumb & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2 no-print">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-600">
          <Link href="/" className="hover:text-slate-900 font-semibold">
            Home
          </Link>
          <span>/</span>
          <Link
            href="/civil-services-exams/"
            className="hover:text-slate-900 font-semibold inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-3 h-3" />
            Civil Services Exams
          </Link>
          <span>/</span>
          <span className="font-bold text-slate-900">{exam.shortName}</span>
        </nav>
        <ExamDetailActions exam={exam} />
      </div>

      {/* 2. Title & Aliases + 3. Quick Overview */}
      <header className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-xs font-bold">
              {exam.shortName}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold">
              {exam.isCentral ? "Central Civil Services" : `${exam.state} State PCS`}
            </span>
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                isVerified
                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                  : "bg-amber-50 text-amber-800 border border-amber-200"
              }`}
            >
              {isVerified ? (
                <ShieldCheck className="w-3.5 h-3.5" />
              ) : (
                <AlertCircle className="w-3.5 h-3.5" />
              )}
              {exam.officialSources.verificationStatus}
            </span>
          </div>
          <span className="text-[11px] text-slate-500 font-medium">
            Last verified: {exam.officialSources.lastVerifiedAt}
          </span>
        </div>

        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {getExamH1(exam)}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Conducted by <strong>{exam.commission}</strong> • Also known as:{" "}
            <span className="font-semibold text-slate-800">{exam.aliases.join(", ")}</span>
          </p>
        </div>

        <nav
          aria-label="Exam subpages"
          className="flex flex-wrap gap-1.5 pt-1 text-xs font-bold no-print"
        >
          <Link
            href={`/civil-services-exams/${exam.slug}/syllabus/`}
            className="px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800"
          >
            Syllabus
          </Link>
          <Link
            href={`/civil-services-exams/${exam.slug}/exam-pattern/`}
            className="px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800"
          >
            Exam Pattern
          </Link>
          <Link
            href={`/civil-services-exams/${exam.slug}/prelims/`}
            className="px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800"
          >
            Prelims
          </Link>
          <Link
            href={`/civil-services-exams/${exam.slug}/mains/`}
            className="px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800"
          >
            Mains
          </Link>
          <Link
            href={`/civil-services-exams/${exam.slug}/interview/`}
            className="px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800"
          >
            Interview
          </Link>
          {getExamPyqStages(exam.slug).length > 0 && (
            <Link
              href={`/civil-services-exams/${exam.slug}/pyq/`}
              className="px-2.5 py-1 rounded-lg border border-teal-200 bg-teal-50 hover:bg-teal-100 text-teal-800"
            >
              Previous Year Question Papers (PYQ) →
            </Link>
          )}
        </nav>

        {/* Quick Overview Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
              Prelims Total (Cutoff)
            </span>
            <strong className="text-lg font-extrabold text-slate-900">
              {prelimsTotal} <span className="text-xs font-semibold text-slate-500">({prelimsMerit} Merit)</span>
            </strong>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
              Mains Merit Marks
            </span>
            <strong className="text-lg font-extrabold text-slate-900">{mainsMerit}</strong>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
              {exam.interviewName}
            </span>
            <strong className="text-lg font-extrabold text-slate-900">{exam.interviewMarks}</strong>
          </div>
          <div className="rounded-xl bg-teal-50 border border-teal-200 p-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-800 block">
              Final Selection Merit
            </span>
            <strong className="text-lg font-extrabold text-teal-900">{finalMerit}</strong>
          </div>
        </div>

        {/* Stage Quick Links + PYQ Link */}
        <div className="flex flex-wrap items-center gap-2 pt-1 no-print">
          <Link
            href={`/civil-services-exams/${exam.slug}/prelims/`}
            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-800"
          >
            Prelims Pattern &amp; Syllabus →
          </Link>
          <Link
            href={`/civil-services-exams/${exam.slug}/mains/`}
            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-800"
          >
            Mains Papers &amp; Marks →
          </Link>
          <Link
            href={`/civil-services-exams/${exam.slug}/interview/`}
            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-800"
          >
            Interview &amp; Merit →
          </Link>
          {exam.linkedPyqSlug && (
            <Link
              href={exam.linkedPyqSlug}
              className="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold inline-flex items-center gap-1"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Practice {exam.shortName} PYQs</span>
            </Link>
          )}
          <Link
            href="/civil-services-exams/compare/"
            className="px-3 py-1.5 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 text-xs font-bold inline-flex items-center gap-1"
          >
            <Scale className="w-3.5 h-3.5" />
            <span>Compare with Other Exams</span>
          </Link>
        </div>
      </header>

      {/* 4. Examination Stage Timeline */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
        <h2 className="text-lg font-extrabold text-slate-900">Examination Stages</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {exam.stages.map((st, idx) => (
            <div
              key={st}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 flex items-start gap-3"
            >
              <span className="h-7 w-7 rounded-full bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                {idx + 1}
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">{st}</h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  {idx === 0
                    ? `Screening stage (${prelimsTotal} total marks; not counted in final merit)`
                    : idx === 1
                    ? `Written exam (${mainsMerit} merit marks${
                        mainsExcluded > 0 ? `; ${mainsExcluded} qualifying marks excluded` : ""
                      })`
                    : `${exam.interviewName} (${exam.interviewMarks} merit marks)`}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Prelims Paper Table */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
        <h2 className="text-lg font-extrabold text-slate-900">
          Preliminary Examination Pattern ({prelimsTotal} Marks)
        </h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="p-3 font-bold">Paper</th>
                <th className="p-3 font-bold">Subject</th>
                <th className="p-3 font-bold text-right">Marks</th>
                <th className="p-3 font-bold">Duration</th>
                <th className="p-3 font-bold">Type &amp; Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {exam.prelimsPapers.map((p) => (
                <tr key={p.paperCode}>
                  <td className="p-3 font-bold text-slate-900 whitespace-nowrap">{p.paperCode}</td>
                  <td className="p-3 text-slate-800">
                    <div className="font-semibold">{p.subject}</div>
                    {p.qualifyingCriteria && (
                      <div className="text-[11px] text-amber-800 mt-0.5">
                        {p.qualifyingCriteria}
                      </div>
                    )}
                    {p.negativeMarking && (
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        Negative marking: {p.negativeMarking}
                      </div>
                    )}
                  </td>
                  <td className="p-3 font-bold text-slate-900 text-right">{p.marks}</td>
                  <td className="p-3 text-slate-600 whitespace-nowrap">{p.duration || "—"}</td>
                  <td className="p-3">
                    <div className="flex flex-wrap gap-1">
                      <StatusBadge label={p.questionType} variant={p.questionType} />
                      <StatusBadge label={p.meritStatus} variant={p.meritStatus} />
                      <StatusBadge label="Compulsory" variant="Compulsory" />
                    </div>
                  </td>
                </tr>
              ))}
              <tr className="bg-slate-50 font-extrabold text-slate-900">
                <td className="p-3" colSpan={2}>
                  Total Prelims Marks (Screening Cutoff: {prelimsMerit} Marks)
                </td>
                <td className="p-3 text-right">{prelimsTotal}</td>
                <td className="p-3" colSpan={2} />
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">{exam.prelimsQualifyingNote}</p>
      </section>

      {/* 6. Mains Paper Table */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
        <h2 className="text-lg font-extrabold text-slate-900">
          Main Examination Pattern ({mainsMerit} Merit Marks)
        </h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="p-3 font-bold">Paper</th>
                <th className="p-3 font-bold">Subject</th>
                <th className="p-3 font-bold text-right">Marks</th>
                <th className="p-3 font-bold">Status &amp; Type</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {exam.mainsPapers.map((p) => (
                <tr key={p.paperCode}>
                  <td className="p-3 font-bold text-slate-900 whitespace-nowrap">{p.paperCode}</td>
                  <td className="p-3 text-slate-800">
                    <div className="font-semibold">{p.subject}</div>
                    {p.breakdown && (
                      <div className="text-[11px] text-slate-600 mt-0.5">{p.breakdown}</div>
                    )}
                    {p.qualifyingCriteria && (
                      <div className="text-[11px] text-amber-800 mt-0.5">
                        {p.qualifyingCriteria}
                      </div>
                    )}
                  </td>
                  <td className="p-3 font-bold text-slate-900 text-right">{p.marks}</td>
                  <td className="p-3">
                    <div className="flex flex-wrap gap-1">
                      <StatusBadge label={p.meritStatus} variant={p.meritStatus} />
                      <StatusBadge label={p.questionType} variant={p.questionType} />
                      <StatusBadge
                        label={p.isOptional ? "Optional" : "Compulsory"}
                        variant={p.isOptional ? "Optional" : "Compulsory"}
                      />
                    </div>
                  </td>
                </tr>
              ))}
              <tr className="bg-slate-50 font-extrabold text-slate-900">
                <td className="p-3" colSpan={2}>
                  Mains Merit Total
                  {mainsExcluded > 0
                    ? ` (${mainsWrittenTotal} Written − ${mainsExcluded} Qualifying Excluded)`
                    : ""}
                </td>
                <td className="p-3 text-right">{mainsMerit}</td>
                <td className="p-3" />
              </tr>
            </tbody>
          </table>
        </div>
        {exam.mainsNote && <p className="text-xs text-slate-600 leading-relaxed">{exam.mainsNote}</p>}
        <p className="text-xs text-slate-700">
          <strong>Optional Subject:</strong> {exam.optionalSubjectNote}
        </p>
      </section>

      {/* 7. Subject-Wise Syllabus (Expandable) */}
      <section
        id="syllabus"
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4"
      >
        <h2 className="text-lg font-extrabold text-slate-900">
          Subject-Wise Syllabus Breakdown
        </h2>
        <div className="space-y-3">
          {exam.prelimsSubjects.map((grp) => (
            <details
              key={grp.groupName}
              open
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
            >
              <summary className="text-sm font-extrabold text-slate-900 cursor-pointer">
                {grp.groupName} ({grp.subjects.length} Topics)
              </summary>
              <ul className="mt-2.5 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3 text-xs text-slate-700">
                {grp.subjects.map((sub) => (
                  <li key={sub} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                    <span>{sub}</span>
                  </li>
                ))}
              </ul>
            </details>
          ))}

          {exam.jpscLanguageOptions && (
            <details open className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <summary className="text-sm font-extrabold text-slate-900 cursor-pointer">
                Mains Paper II — Notified Language &amp; Literature Options (
                {exam.jpscLanguageOptions.length})
              </summary>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {exam.jpscLanguageOptions.map((lang) => (
                  <span
                    key={lang}
                    className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-800"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </details>
          )}
        </div>
      </section>

      {/* 8. Qualifying Criteria, 9. Interview & 10. Final Merit Calculation */}
      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2">
          <h2 className="text-base font-extrabold text-slate-900">
            Qualifying vs Merit Marks
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {exam.prelimsQualifyingNote}
          </p>
          {mainsExcluded > 0 ? (
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              In Mains, <strong>{mainsExcluded} marks</strong> belong to qualifying papers and are
              excluded from the final ranking.
            </p>
          ) : (
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              All Mains written papers ({mainsMerit} marks) count directly toward the Mains merit
              total.
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-teal-200 bg-teal-50/50 p-5 shadow-xs space-y-2">
          <h2 className="text-base font-extrabold text-slate-900">
            {exam.interviewName} &amp; Final Merit ({finalMerit} Marks)
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 font-semibold">{exam.finalMeritNote}</p>
          {exam.interviewNote && (
            <p className="text-xs text-slate-600 leading-relaxed">{exam.interviewNote}</p>
          )}
        </div>
      </section>

      {/* 11. Official Sources */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-extrabold text-slate-900">
            Official Commission Sources &amp; Verification
          </h2>
          <span className="text-xs font-semibold text-slate-500">
            Pattern Version: {exam.officialSources.patternVersion}
          </span>
        </div>
        <div className="grid gap-2 sm:grid-cols-3 text-xs">
          <a
            href={exam.officialSources.commissionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 p-3 flex items-center justify-between font-bold text-slate-800"
          >
            <span>Official Commission Website</span>
            <ExternalLink className="w-3.5 h-3.5 text-teal-700" />
          </a>
          <a
            href={exam.officialSources.notificationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 p-3 flex items-center justify-between font-bold text-slate-800"
          >
            <span>Notifications &amp; Notices</span>
            <ExternalLink className="w-3.5 h-3.5 text-teal-700" />
          </a>
          <a
            href={exam.officialSources.syllabusUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 p-3 flex items-center justify-between font-bold text-slate-800"
          >
            <span>Syllabus / Official Archive</span>
            <ExternalLink className="w-3.5 h-3.5 text-teal-700" />
          </a>
        </div>
        <p className="text-[11px] text-slate-500">
          Source: {exam.officialSources.sourceReference} • Verified on{" "}
          {exam.officialSources.lastVerifiedAt}
          {exam.officialSources.verificationNote
            ? ` • Note: ${exam.officialSources.verificationNote}`
            : ""}
        </p>
        <p className="text-[11px] text-slate-500 border-t border-slate-100 pt-2">
          QuickSevaTool is an independent examination information platform. It is not affiliated
          with UPSC or any State Public Service Commission. Candidates should refer to official
          notifications for authoritative examination details.
        </p>
      </section>

      {/* 12. FAQs */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
        <h2 className="text-lg font-extrabold text-slate-900">Frequently Asked Questions</h2>
        <div className="space-y-2.5">
          {exam.faqs.map((f) => (
            <div key={f.q} className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5">
              <h3 className="text-sm font-bold text-slate-900">{f.q}</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 13. Related Examinations & Common Syllabus */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3 no-print">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-extrabold text-slate-900">Related Civil Services Exams</h2>
          <div className="flex flex-wrap gap-2 text-xs font-bold">
            <Link
              href="/civil-services-exams/common-syllabus/"
              className="text-teal-700 hover:underline"
            >
              UPSC &amp; State PCS Common Syllabus →
            </Link>
            {exam.slug !== "upsc" && (
              <Link
                href={`/civil-services-exams/compare/upsc-vs-${
                  exam.slug === "uppsc"
                    ? "uppcs"
                    : exam.slug === "hpsc"
                    ? "hcs"
                    : exam.slug === "rpsc"
                    ? "ras"
                    : exam.slug
                }/`}
                className="text-teal-700 hover:underline"
              >
                Compare UPSC vs {exam.shortName} →
              </Link>
            )}
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {relatedExams.map((rel) => (
            <Link
              key={rel.slug}
              href={`/civil-services-exams/${rel.slug}/`}
              className="rounded-xl border border-slate-200 bg-slate-50 hover:border-teal-400 p-3 transition-colors"
            >
              <span className="text-xs font-extrabold text-slate-900 block">{rel.shortName}</span>
              <span className="text-[11px] text-slate-500 block mt-0.5">{rel.state}</span>
              <span className="text-[11px] font-bold text-teal-700 block mt-1">
                Final Merit: {computeFinalMeritMarks(rel)} →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
