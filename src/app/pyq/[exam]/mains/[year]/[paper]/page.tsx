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
import { buildMainsPaperSeo } from "@/data/pyqSeo";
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
  const seo = buildMainsPaperSeo(
    meta.id,
    meta.shortName,
    meta.commission,
    yearNum,
    paperType,
    paperQs.length
  );

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: { canonical: `${SITE_CONFIG.domain}/pyq/${meta.id}/mains/${yearNum}/${paper}/` },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `${SITE_CONFIG.domain}/pyq/${meta.id}/mains/${yearNum}/${paper}/`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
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
  const seo = buildMainsPaperSeo(
    meta.id,
    meta.shortName,
    meta.commission,
    yearNum,
    paperType,
    paperQs.length
  );

  return (
    <div className="mx-auto max-w-5xl px-3 sm:px-4 py-3 sm:py-6 space-y-4 sm:space-y-6">
      <SeoJsonLd
        name={`${meta.shortName} ${yearNum} Mains ${paperType} Question Paper`}
        description={`${meta.shortName} ${yearNum} Mains ${paperType} descriptive questions with marks, word limits, and printable question paper PDF.`}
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
              heading: "Common Search Terms Covered",
              text: `Also searched as: ${seo.alsoSearchedAs}.`,
            },
            {
              heading: "Timed Answer Writing Mode",
              text: "Switch to 'Practice (Questions)' and print the question paper without approach hints for timed 150/250-word practice.",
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
