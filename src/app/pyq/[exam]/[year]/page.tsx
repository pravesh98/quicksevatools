import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd, PyqQuestionsJsonLd } from "@/components/SeoJsonLd";
import { ToolGuideSection } from "@/components/ToolGuideSection";
import { PyqBankClient } from "@/components/PyqBankClient";
import { EXAMS, PYQ_QUESTIONS, OFFICIAL_PAPER_PDFS, type ExamId } from "@/data/pyqData";
import { SITE_CONFIG } from "@/lib/siteConfig";

interface Props {
  params: Promise<{ exam: string; year: string }>;
}

export async function generateStaticParams() {
  const pairs = new Map<string, { exam: string; year: string }>();
  for (const q of PYQ_QUESTIONS) {
    const key = `${q.examId}-${q.year}`;
    if (!pairs.has(key)) {
      pairs.set(key, { exam: q.examId, year: String(q.year) });
    }
  }
  for (const pdf of OFFICIAL_PAPER_PDFS) {
    if (pdf.stage !== "prelims") continue;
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

  const yearQs = PYQ_QUESTIONS.filter((q) => q.examId === meta.id && q.year === yearNum);
  const countLabel = yearQs.length > 0 ? ` (${yearQs.length} Questions & Official Key)` : "";

  return {
    title: `${meta.shortName} ${yearNum} Prelims Question Paper${countLabel} — Practice & A4 PDF`,
    description: `Read and practice all ${yearQs.length > 0 ? `${yearQs.length} verbatim ` : ""}${meta.shortName} ${yearNum} Prelims GS Paper-I Previous Year Questions with official answer keys, explanations, and free A4 Print / Save as PDF.`,
    keywords: [
      `${meta.shortName.toLowerCase()} ${yearNum} question paper`,
      `${meta.shortName.toLowerCase()} ${yearNum} prelims gs paper 1 questions with answers`,
      `${meta.shortName.toLowerCase()} ${yearNum} prelims pyq`,
      `${meta.shortName.toLowerCase()} ${yearNum} answer key pdf`,
      `${meta.commission.toLowerCase()} ${yearNum} paper`,
    ],
    alternates: { canonical: `${SITE_CONFIG.domain}/pyq/${meta.id}/${yearNum}/` },
    openGraph: {
      title: `${meta.shortName} ${yearNum} Prelims Question Paper & Topic-Wise PYQs (A4 PDF)`,
      description: `Practice ${meta.shortName} ${yearNum} Prelims Previous Year Questions topic-wise with official answer keys and free A4 Print / Save as PDF.`,
      url: `${SITE_CONFIG.domain}/pyq/${meta.id}/${yearNum}/`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${meta.shortName} ${yearNum} Prelims Question Paper & PYQs (A4 PDF)`,
      description: `Practice ${meta.shortName} ${yearNum} Prelims PYQs topic-wise with official answer keys and printable A4 PDF.`,
    },
  };
}

export default async function ExamYearPyqPage({ params }: Props) {
  const { exam, year } = await params;
  const meta = EXAMS.find((e) => e.id === (exam as ExamId));
  const yearNum = Number(year);
  if (!meta || !Number.isFinite(yearNum)) notFound();

  const yearQs = PYQ_QUESTIONS.filter((q) => q.examId === meta.id && q.year === yearNum);

  return (
    <div className="mx-auto max-w-5xl px-3 sm:px-4 py-3 sm:py-6 space-y-4 sm:space-y-6">
      <SeoJsonLd
        name={`${meta.shortName} ${yearNum} Prelims PYQ Bank`}
        description={`${meta.shortName} ${yearNum} Prelims Previous Year Questions with official answer key and printable A4 PDF.`}
        path={`/pyq/${meta.id}/${yearNum}/`}
        category="EducationalApplication"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "PYQ Papers", path: "/pyq/" },
          { name: meta.shortName, path: `/pyq/${meta.id}/` },
          { name: `${meta.shortName} ${yearNum}`, path: `/pyq/${meta.id}/${yearNum}/` },
        ]}
      />
      <PyqQuestionsJsonLd
        paperName={`${meta.shortName} ${yearNum} Prelims Question Paper`}
        path={`/pyq/${meta.id}/${yearNum}/`}
        questions={yearQs.map((q) => ({
          question: q.question,
          answerText:
            q.answerIndex !== null && q.answerIndex !== undefined
              ? `${q.options[q.answerIndex]} — ${q.explanation}`
              : q.explanation,
        }))}
      />
      <PyqBankClient initialExam={meta.id} initialYear={yearNum} />
      <div className="no-print">
        <AdSlot slotId={SITE_CONFIG.adSlots.examPhotoBottom} format="horizontal" />
      </div>
      <div className="no-print">
        <ToolGuideSection
          title={`${meta.shortName} ${yearNum} Prelims Paper & Official Archive`}
          intro={`Official question papers and answer keys are published by ${meta.commission} (${meta.officialPapersUrl}).`}
          points={[
            {
              heading: "Topic-Wise Filtering",
              text: "Filter this year's paper by History, Polity, Geography, Economy, Environment, Science & Tech, or State Special.",
            },
            {
              heading: "Practice & Revision A4 PDF",
              text: "Print without answers for timed practice or with full explanations for quick revision.",
            },
          ]}
          faqs={[
            {
              q: `Where can I download the official ${meta.shortName} ${yearNum} PDF?`,
              a: `You can visit ${meta.commission}'s official archive at ${meta.officialPapersUrl} or use the Print / Save A4 PDF button above.`,
            },
          ]}
        />
      </div>
    </div>
  );
}
