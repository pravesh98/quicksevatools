import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ToolGuideSection } from "@/components/ToolGuideSection";
import { ExamYearsFolderView } from "@/components/PyqFolderViews";
import { EXAMS, type ExamId } from "@/data/pyqData";
import { SITE_CONFIG } from "@/lib/siteConfig";

interface Props {
  params: Promise<{ exam: string }>;
}

export async function generateStaticParams() {
  return EXAMS.map((exam) => ({ exam: exam.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { exam } = await params;
  const meta = EXAMS.find((e) => e.id === exam);
  if (!meta) return {};

  return {
    title: `${meta.shortName} Topic-Wise PYQs — Prelims Questions & Printable A4 PDF`,
    description: meta.description,
    keywords: [
      `${meta.shortName.toLowerCase()} pyq`,
      `${meta.shortName.toLowerCase()} topic wise previous year questions`,
      `${meta.shortName.toLowerCase()} prelims paper pdf`,
      `${meta.commission.toLowerCase()} pyq`,
    ],
    alternates: { canonical: `${SITE_CONFIG.domain}/pyq/${meta.id}/` },
    openGraph: {
      title: `${meta.shortName} Topic-Wise PYQs — Prelims Questions & Printable A4 PDF`,
      description: meta.description,
      url: `${SITE_CONFIG.domain}/pyq/${meta.id}/`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${meta.shortName} Topic-Wise PYQs & Printable A4 PDF`,
      description: meta.description,
    },
  };
}

export default async function ExamPyqPage({ params }: Props) {
  const { exam } = await params;
  const meta = EXAMS.find((e) => e.id === (exam as ExamId));
  if (!meta) notFound();

  return (
    <div className="mx-auto max-w-5xl px-3 sm:px-4 py-3 sm:py-6 space-y-4 sm:space-y-6">
      <SeoJsonLd
        name={`${meta.shortName} Topic-Wise PYQ Bank`}
        description={meta.description}
        path={`/pyq/${meta.id}/`}
        category="EducationalApplication"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "PYQ Papers", path: "/pyq/" },
          { name: meta.shortName, path: `/pyq/${meta.id}/` },
        ]}
      />
      <ExamYearsFolderView examId={meta.id} />
      <div className="no-print">
        <AdSlot slotId={SITE_CONFIG.adSlots.examPhotoBottom} format="horizontal" />
      </div>
      <div className="no-print">
        <ToolGuideSection
          title={`${meta.shortName} Prelims PYQ Guide`}
          intro={meta.description}
          points={[
            {
              heading: "Topic-Wise Practice",
              text: "Filter questions by History, Polity, Geography, Economy, Environment, Science & Tech, or State Special.",
            },
            {
              heading: "Save Clean A4 PDF",
              text: "Click 'Print / Save A4 PDF' and pick Practice (Questions Only) or Revision (With Answers) to save offline.",
            },
          ]}
          faqs={[
            {
              q: `Where are official ${meta.shortName} papers published?`,
              a: `Official question papers and answer keys are published by ${meta.commission} at ${meta.officialPortal}.`,
            },
            {
              q: "Can I print without the answer key for mock practice?",
              a: "Yes. Select 'Practice (Questions Only)' before clicking Print / Save A4 PDF.",
            },
          ]}
        />
      </div>
    </div>
  );
}
