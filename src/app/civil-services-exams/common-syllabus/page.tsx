import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ArrowRight, CheckCircle2, Info } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { ExamDirectoryJsonLd } from "@/components/SeoJsonLd";
import {
  CIVIL_SERVICES_EXAMS,
  COMMON_SYLLABUS_MATRIX,
  computeMainsMeritMarks,
  computeFinalMeritMarks,
} from "@/data/civilServicesExams";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "UPSC and State PCS Common Syllabus – Overlap, Subject Mapping & Extra Prep",
  description:
    "Explore the common syllabus between UPSC CSE and State PCS exams (UPPCS, Haryana HCS, WBCS, JPSC, BPSC, RPSC RAS), State PCS without optional subjects, compulsory Hindi rules, and state-specific extra preparation.",
  keywords: [
    "upsc and state pcs common syllabus",
    "upsc and uppcs common syllabus",
    "upsc and bpsc common syllabus",
    "upsc and jpsc common syllabus",
    "upsc and ras common syllabus",
    "state pcs exams without optional subjects",
    "state pcs exams with compulsory hindi",
    "state pcs exams with qualifying csat",
    "state pcs mains marks comparison",
  ],
  alternates: { canonical: `${SITE_CONFIG.domain}/civil-services-exams/common-syllabus/` },
  openGraph: {
    title: "UPSC and State PCS Common Syllabus | QuickSevaTool",
    description:
      "12-subject overlap table across UPSC CSE, UPPCS, HCS, WBCS, JPSC, BPSC, and RAS, plus additional state-specific preparation notes.",
    url: `${SITE_CONFIG.domain}/civil-services-exams/common-syllabus/`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UPSC and State PCS Common Syllabus | QuickSevaTool",
    description:
      "12-subject syllabus mapping across UPSC and 6 State PCS examinations.",
  },
};

export default function CommonSyllabusPage() {
  const noOptionalExams = CIVIL_SERVICES_EXAMS.filter((e) => !e.optionalSubjectRequired);
  const csatExams = CIVIL_SERVICES_EXAMS.filter((e) => e.csatRequired);
  const hindiExams = CIVIL_SERVICES_EXAMS.filter((e) => e.hindiPaperRequired);

  return (
    <div className="mx-auto max-w-6xl px-3 sm:px-4 py-4 sm:py-6 space-y-6">
      <ExamDirectoryJsonLd
        name="UPSC and State PCS Common Syllabus"
        description="Subject-to-examination mapping across UPSC CSE, UPPSC PCS, Haryana HCS, WBCS, JPSC CCE, BPSC CCE, and RPSC RAS, plus state-specific additional preparation."
        path="/civil-services-exams/common-syllabus/"
        lastUpdated="2026-12-31"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Civil Services Exams", path: "/civil-services-exams/" },
          { name: "Common Syllabus", path: "/civil-services-exams/common-syllabus/" },
        ]}
      />

      <nav className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
        <Link href="/" className="hover:text-teal-700 font-medium">
          Home
        </Link>
        <span>/</span>
        <Link href="/civil-services-exams/" className="hover:text-teal-700 font-medium">
          Civil Services Exams
        </Link>
        <span>/</span>
        <span className="font-bold text-slate-800">Common Syllabus</span>
      </nav>

      <header className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-3">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-[11px] font-bold">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Integrated UPSC + State PCS Preparation Guide</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          UPSC and State PCS Common Syllabus
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Core subjects such as Indian History, Geography, Polity, Economy, Environment, Science
          &amp; Technology, and Current Affairs form the shared foundation across UPSC CSE and major
          State PCS examinations. Rather than inventing unverified overlap percentages, this
          reference maps each of the 12 core subject areas directly against the official Prelims and
          Mains schemes of all seven examinations.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          <Link
            href="/civil-services-exams/compare/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
          >
            <span>Compare Exam Marks &amp; Papers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/civil-services-exams/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-xs font-bold hover:bg-slate-100"
          >
            <span>All 7 Exam Hubs</span>
          </Link>
        </div>
      </header>

      {/* 12-Subject Mapping Table */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">
            Subject-to-Examination Syllabus Mapping (12 Core Areas)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Direct coverage across Prelims and Mains based on verified commission syllabuses.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="p-2.5 font-bold">Subject</th>
                <th className="p-2.5 font-bold">UPSC</th>
                <th className="p-2.5 font-bold">UPPCS</th>
                <th className="p-2.5 font-bold">HCS</th>
                <th className="p-2.5 font-bold">WBCS</th>
                <th className="p-2.5 font-bold">JPSC</th>
                <th className="p-2.5 font-bold">BPSC</th>
                <th className="p-2.5 font-bold">RAS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {COMMON_SYLLABUS_MATRIX.map((row) => (
                <tr key={row.subject} className="hover:bg-slate-50/80">
                  <td className="p-2.5 font-bold text-slate-900">{row.subject}</td>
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
      </section>

      {/* High-Intent Categorized Breakdown */}
      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2.5">
          <h2 className="text-base font-extrabold text-slate-900">
            State PCS Exams Without Optional Subjects
          </h2>
          <p className="text-xs text-slate-600">
            These examinations assess candidates through uniform General Studies, Essay, and
            Language papers without a separate merit Optional subject:
          </p>
          <ul className="space-y-1.5 text-xs">
            {noOptionalExams.map((e) => (
              <li key={e.slug} className="flex items-center justify-between gap-2">
                <Link
                  href={`/civil-services-exams/${e.slug}/`}
                  className="font-bold text-teal-700 hover:underline flex items-center gap-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{e.shortName}</span>
                </Link>
                <span className="text-slate-500">
                  Mains {computeMainsMeritMarks(e)} / Final {computeFinalMeritMarks(e)}
                </span>
              </li>
            ))}
          </ul>
          <p className="text-[11px] text-slate-500">
            Note: BPSC CCE includes a 100-mark Optional paper that is{" "}
            <strong>qualifying objective</strong> only and excluded from the 900-mark Mains merit.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2.5">
          <h2 className="text-base font-extrabold text-slate-900">
            Exams with Qualifying CSAT in Prelims
          </h2>
          <p className="text-xs text-slate-600">
            These exams conduct two Prelims papers where Paper II (CSAT) requires 33% qualifying
            marks while Paper I determines Prelims merit:
          </p>
          <ul className="space-y-1.5 text-xs">
            {csatExams.map((e) => (
              <li key={e.slug} className="flex items-center justify-between gap-2">
                <Link
                  href={`/civil-services-exams/${e.slug}/prelims/`}
                  className="font-bold text-teal-700 hover:underline flex items-center gap-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{e.shortName}</span>
                </Link>
                <span className="text-slate-500">{e.prelimsPapers[1]?.marks ?? 0} CSAT marks</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2.5">
          <h2 className="text-base font-extrabold text-slate-900">
            Exams with Compulsory Hindi / Language Papers
          </h2>
          <p className="text-xs text-slate-600">
            Language papers carry either qualifying cutoffs or direct merit weightage in Mains:
          </p>
          <ul className="space-y-1.5 text-xs">
            {hindiExams.map((e) => (
              <li key={e.slug} className="flex items-center justify-between gap-2">
                <Link
                  href={`/civil-services-exams/${e.slug}/mains/`}
                  className="font-bold text-teal-700 hover:underline flex items-center gap-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{e.shortName}</span>
                </Link>
                <span className="text-slate-500">
                  {e.mainsPapers
                    .filter((p) => p.isLanguage)
                    .map((p) => `${p.subject} (${p.marks})`)
                    .join(", ")}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* State-Specific Extra Prep */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
        <h2 className="text-lg font-extrabold text-slate-900">
          Additional Preparation Needed After UPSC for Each State PCS
        </h2>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {CIVIL_SERVICES_EXAMS.filter((e) => e.slug !== "upsc-cse").map((exam) => (
            <div
              key={exam.slug}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <Link
                  href={`/civil-services-exams/${exam.slug}/`}
                  className="text-sm font-extrabold text-slate-900 hover:text-teal-700"
                >
                  {exam.shortName}
                </Link>
                <span className="text-[11px] font-bold text-slate-500">{exam.state}</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{exam.additionalPrepAfterUpsc}</p>
              <div className="pt-1 flex flex-wrap gap-2 text-[11px] font-bold">
                <Link
                  href={`/civil-services-exams/${exam.slug}/`}
                  className="text-teal-700 hover:underline"
                >
                  Full Pattern →
                </Link>
                <Link
                  href={`/civil-services-exams/compare/upsc-vs-${
                    exam.slug === "uppsc-pcs"
                      ? "uppcs"
                      : exam.slug === "haryana-hcs"
                      ? "hcs"
                      : exam.slug === "bpsc-cce"
                      ? "bpsc"
                      : exam.slug === "jharkhand-jpsc"
                      ? "jpsc"
                      : exam.slug === "rajasthan-ras"
                      ? "ras"
                      : "wbcs"
                  }/`}
                  className="text-slate-700 hover:underline"
                >
                  UPSC vs {exam.shortName} →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-[11px] text-slate-600 flex items-start gap-2">
        <Info className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
        <p>
          QuickSevaTool is an independent examination information platform. It is not affiliated
          with UPSC or any State Public Service Commission. Candidates should refer to official
          notifications for authoritative examination details.
        </p>
      </div>

      <AdSlot slotId={SITE_CONFIG.adSlots.examPhotoBottom} format="auto" />
    </div>
  );
}
