import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd, PyqQuestionsJsonLd } from "@/components/SeoJsonLd";
import { ToolGuideSection } from "@/components/ToolGuideSection";
import { MainsPaperClient } from "@/components/MainsPaperClient";
import { EXAMS, MAINS_QUESTIONS, OFFICIAL_PAPER_PDFS, type ExamId } from "@/data/pyqData";
import { SITE_CONFIG } from "@/lib/siteConfig";

interface Props {
  params: Promise<{ exam: string; year: string }>;
}

export async function generateStaticParams() {
  const pairs = new Map<string, { exam: string; year: string }>();
  for (const q of MAINS_QUESTIONS) {
    const key = `${q.examId}-${q.year}`;
    if (!pairs.has(key)) {
      pairs.set(key, { exam: q.examId, year: String(q.year) });
    }
  }
  for (const pdf of OFFICIAL_PAPER_PDFS) {
    if (pdf.stage !== "mains") continue;
    const key = `${pdf.examId}-${pdf.year}`;
    if (!pairs.has(key)) {
      pairs.set(key, { exam: pdf.examId, year: String(pdf.year) });
    }
  }
  return Array.from(pairs.values());
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { exam, year } = await params;
  const meta = EXAMS.find((e) => e.id === exam);
  const yearNum = Number(year);
  if (!meta || !Number.isFinite(yearNum)) return {};

  return {
    title: `${meta.shortName} ${yearNum} Mains Question Paper (GS & Essay) — Free A4 PDF`,
    description: `Practice ${meta.shortName} ${yearNum} Mains descriptive questions with marks, word limits, answer-writing approach hints, and printable A4 PDF.`,
    keywords: [
      `${meta.shortName.toLowerCase()} ${yearNum} mains question paper`,
      `${meta.shortName.toLowerCase()} mains pyq ${yearNum}`,
      `${meta.shortName.toLowerCase()} mains gs paper pdf`,
      `${meta.commission.toLowerCase()} mains ${yearNum}`,
    ],
    alternates: { canonical: `${SITE_CONFIG.domain}/pyq/${meta.id}/mains/${yearNum}/` },
    openGraph: {
      title: `${meta.shortName} ${yearNum} Mains Question Paper — Free A4 PDF`,
      description: `Practice ${meta.shortName} ${yearNum} Mains descriptive questions with marks, word limits, approach hints, and printable A4 PDF.`,
      url: `${SITE_CONFIG.domain}/pyq/${meta.id}/mains/${yearNum}/`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${meta.shortName} ${yearNum} Mains Question Paper (A4 PDF)`,
      description: `Practice ${meta.shortName} ${yearNum} Mains descriptive questions with marks, word limits, and printable A4 PDF.`,
    },
  };
}

export default async function ExamMainsYearPage({ params }: Props) {
  const { exam, year } = await params;
  const meta = EXAMS.find((e) => e.id === (exam as ExamId));
  const yearNum = Number(year);
  if (!meta || !Number.isFinite(yearNum)) notFound();

  const yearMainsQs = MAINS_QUESTIONS.filter((q) => q.examId === meta.id && q.year === yearNum);

  return (
    <div className="mx-auto max-w-5xl px-3 sm:px-4 py-3 sm:py-6 space-y-4 sm:space-y-6">
      <SeoJsonLd
        name={`${meta.shortName} ${yearNum} Mains Question Paper`}
        description={`${meta.shortName} ${yearNum} Mains descriptive questions with marks, word limits, and printable A4 PDF.`}
        path={`/pyq/${meta.id}/mains/${yearNum}/`}
        category="EducationalApplication"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "PYQ Papers", path: "/pyq/" },
          { name: meta.shortName, path: `/pyq/${meta.id}/` },
          { name: `${meta.shortName} ${yearNum} Mains`, path: `/pyq/${meta.id}/mains/${yearNum}/` },
        ]}
      />
      <PyqQuestionsJsonLd
        paperName={`${meta.shortName} ${yearNum} Mains Question Paper`}
        path={`/pyq/${meta.id}/mains/${yearNum}/`}
        questions={yearMainsQs.map((q) => ({
          question: q.question,
          answerText: q.approachHint,
        }))}
      />
      <MainsPaperClient examId={meta.id} year={yearNum} />
      <div className="no-print">
        <AdSlot slotId={SITE_CONFIG.adSlots.examPhotoBottom} format="horizontal" />
      </div>
      <div className="no-print">
        <ToolGuideSection
          title={`${meta.shortName} ${yearNum} Mains Paper & Answer Writing Guide`}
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
              q: `Where can I download official ${meta.shortName} Mains papers?`,
              a: `Visit ${meta.commission}'s official archive at ${meta.officialPapersUrl} or use the Save A4 PDF button above.`,
            },
          ]}
        />
      </div>
    </div>
  );
}
