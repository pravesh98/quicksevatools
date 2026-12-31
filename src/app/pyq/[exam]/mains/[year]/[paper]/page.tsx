import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd, PyqQuestionsJsonLd } from "@/components/SeoJsonLd";
import { ToolGuideSection } from "@/components/ToolGuideSection";
import { MainsPaperClient } from "@/components/MainsPaperClient";
import {
  EXAMS,
  MAINS_QUESTIONS,
  OFFICIAL_PAPER_PDFS,
  mainsPaperToSlug,
  slugToMainsPaper,
  type ExamId,
} from "@/data/pyqData";
import { SITE_CONFIG } from "@/lib/siteConfig";

interface Props {
  params: Promise<{ exam: string; year: string; paper: string }>;
}

export async function generateStaticParams() {
  const pairs = new Map<string, { exam: string; year: string; paper: string }>();
  for (const q of MAINS_QUESTIONS) {
    const paperSlug = mainsPaperToSlug(q.paper);
    const key = `${q.examId}-${q.year}-${paperSlug}`;
    if (!pairs.has(key)) {
      pairs.set(key, { exam: q.examId, year: String(q.year), paper: paperSlug });
    }
  }
  for (const pdf of OFFICIAL_PAPER_PDFS) {
    if (pdf.stage !== "mains" || !pdf.paper) continue;
    const paperSlug = mainsPaperToSlug(pdf.paper);
    const key = `${pdf.examId}-${pdf.year}-${paperSlug}`;
    if (!pairs.has(key)) {
      pairs.set(key, { exam: pdf.examId, year: String(pdf.year), paper: paperSlug });
    }
  }
  return Array.from(pairs.values());
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { exam, year, paper } = await params;
  const meta = EXAMS.find((e) => e.id === exam);
  const yearNum = Number(year);
  const paperType = slugToMainsPaper(paper);
  if (!meta || !Number.isFinite(yearNum) || !paperType) return {};

  const paperQs = MAINS_QUESTIONS.filter(
    (q) => q.examId === meta.id && q.year === yearNum && q.paper === paperType
  );
  const countLabel = paperQs.length > 0 ? ` (${paperQs.length} Questions)` : "";

  return {
    title: `${meta.shortName} ${yearNum} Mains ${paperType} Question Paper${countLabel} — A4 PDF`,
    description: `Read all ${paperQs.length > 0 ? `${paperQs.length} verbatim ` : ""}${meta.shortName} ${yearNum} Mains ${paperType} questions with marks, word limits, answer-writing approach hints, and free A4 PDF print.`,
    keywords: [
      `${meta.shortName.toLowerCase()} ${yearNum} mains ${paperType.toLowerCase()} question paper`,
      `${meta.shortName.toLowerCase()} ${yearNum} ${paperType.toLowerCase()} verbatim questions`,
      `${meta.shortName.toLowerCase()} mains ${paperType.toLowerCase()} ${yearNum} pdf`,
      `${meta.commission.toLowerCase()} ${yearNum} ${paperType.toLowerCase()}`,
    ],
    alternates: { canonical: `${SITE_CONFIG.domain}/pyq/${meta.id}/mains/${yearNum}/${paper}/` },
    openGraph: {
      title: `${meta.shortName} ${yearNum} Mains ${paperType} Question Paper (A4 PDF)`,
      description: `Complete ${meta.shortName} ${yearNum} Mains ${paperType} questions with marks, word limits, approach hints, and printable A4 PDF.`,
      url: `${SITE_CONFIG.domain}/pyq/${meta.id}/mains/${yearNum}/${paper}/`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${meta.shortName} ${yearNum} Mains ${paperType} Question Paper`,
      description: `Practice ${meta.shortName} ${yearNum} Mains ${paperType} questions with marks, word limits, and printable A4 PDF.`,
    },
  };
}

export default async function ExamMainsIndividualPaperPage({ params }: Props) {
  const { exam, year, paper } = await params;
  const meta = EXAMS.find((e) => e.id === (exam as ExamId));
  const yearNum = Number(year);
  const paperType = slugToMainsPaper(paper);
  if (!meta || !Number.isFinite(yearNum) || !paperType) notFound();

  const paperQs = MAINS_QUESTIONS.filter(
    (q) => q.examId === meta.id && q.year === yearNum && q.paper === paperType
  );

  return (
    <div className="mx-auto max-w-5xl px-3 sm:px-4 py-3 sm:py-6 space-y-4 sm:space-y-6">
      <SeoJsonLd
        name={`${meta.shortName} ${yearNum} Mains ${paperType} Question Paper`}
        description={`${meta.shortName} ${yearNum} Mains ${paperType} descriptive questions with marks, word limits, and printable A4 PDF.`}
        path={`/pyq/${meta.id}/mains/${yearNum}/${paper}/`}
        category="EducationalApplication"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "PYQ Papers", path: "/pyq/" },
          { name: meta.shortName, path: `/pyq/${meta.id}/` },
          { name: `${yearNum} Mains`, path: `/pyq/${meta.id}/mains/${yearNum}/` },
          { name: paperType, path: `/pyq/${meta.id}/mains/${yearNum}/${paper}/` },
        ]}
      />
      <PyqQuestionsJsonLd
        paperName={`${meta.shortName} ${yearNum} Mains ${paperType} Question Paper`}
        path={`/pyq/${meta.id}/mains/${yearNum}/${paper}/`}
        questions={paperQs.map((q) => ({
          question: q.question,
          answerText: q.approachHint,
        }))}
      />
      <MainsPaperClient examId={meta.id} year={yearNum} paper={paperType} />
      <div className="no-print">
        <AdSlot slotId={SITE_CONFIG.adSlots.examPhotoBottom} format="horizontal" />
      </div>
      <div className="no-print">
        <ToolGuideSection
          title={`${meta.shortName} ${yearNum} Mains ${paperType} Guide`}
          intro={`Official Mains question papers are published by ${meta.commission} (${meta.officialPapersUrl}).`}
          points={[
            {
              heading: "Timed Answer Writing Mode",
              text: "Switch to 'Practice (Questions)' and print the A4 sheet without approach hints for timed 150/250-word practice.",
            },
            {
              heading: "Revision With Key Points",
              text: "Use 'Revision (With Hints)' to save structured introduction, constitutional/data points, and conclusion frameworks.",
            },
          ]}
          faqs={[
            {
              q: `Where can I download the official ${meta.shortName} ${yearNum} ${paperType} PDF?`,
              a: `Use the Official Full Paper PDF button above or visit ${meta.commission}'s archive at ${meta.officialPapersUrl}.`,
            },
          ]}
        />
      </div>
    </div>
  );
}
