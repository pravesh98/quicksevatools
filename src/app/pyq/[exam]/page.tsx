import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ToolGuideSection } from "@/components/ToolGuideSection";
import { ExamYearsFolderView } from "@/components/PyqFolderViews";
import { EXAMS, type ExamId } from "@/data/pyqData";
import { buildExamHubSeo } from "@/data/pyqSeo";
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
  const seo = buildExamHubSeo(meta.id, meta.shortName, meta.commission);

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: { canonical: `${SITE_CONFIG.domain}/pyq/${meta.id}/` },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `${SITE_CONFIG.domain}/pyq/${meta.id}/`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
    },
  };
}

export default async function ExamPyqPage({ params }: Props) {
  const { exam } = await params;
  const meta = EXAMS.find((e) => e.id === (exam as ExamId));
  if (!meta) notFound();
  const seo = buildExamHubSeo(meta.id, meta.shortName, meta.commission);

  return (
    <div className="mx-auto max-w-5xl px-3 sm:px-4 py-3 sm:py-6 space-y-4 sm:space-y-6">
      <SeoJsonLd
        name={seo.title}
        description={seo.description}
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
              heading: "Common Search Terms Covered",
              text: `Also searched as: ${seo.alsoSearchedAs}.`,
            },
            {
              heading: "Topic-Wise Practice",
              text: "Filter questions by History, Polity, Geography, Economy, Environment, Science & Tech, or State Special.",
            },
            {
              heading: "Save Printable PDF",
              text: "Click 'Print Paper / Save PDF' and pick Practice (Questions Only) or Revision (With Answers) to save offline.",
            },
          ]}
          faqs={[
            {
              q: `Where are official ${meta.shortName} papers published?`,
              a: `Official question papers and answer keys are published by ${meta.commission} at ${meta.officialPortal}.`,
            },
            {
              q: "Can I print without the answer key for mock practice?",
              a: "Yes. Select 'Practice (Questions Only)' before clicking Print Paper / Save PDF.",
            },
          ]}
        />
      </div>
    </div>
  );
}
