import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { ExamDirectoryJsonLd } from "@/components/SeoJsonLd";
import { ExamDetailView } from "@/components/ExamDetailView";
import { AliasRedirect } from "@/components/AliasRedirect";
import {
  CIVIL_SERVICES_EXAMS,
  findExamBySlugOrAlias,
  getAllCanonicalAndAliasParams,
} from "@/data/civilServicesExams";
import { generateExamMetadata, getExamH1 } from "@/lib/civilServicesSeo";
import { SITE_CONFIG } from "@/lib/siteConfig";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllCanonicalAndAliasParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const exam = findExamBySlugOrAlias(slug);
  if (!exam) return {};

  const isAlias = slug !== exam.slug;
  const baseMeta = generateExamMetadata(exam);
  return isAlias ? { ...baseMeta, robots: { index: false, follow: true } } : baseMeta;
}

export default async function CivilServiceExamPage({ params }: Props) {
  const { slug } = await params;
  const exam = findExamBySlugOrAlias(slug);
  if (!exam) notFound();

  if (slug !== exam.slug) {
    return (
      <AliasRedirect
        to={`/civil-services-exams/${exam.slug}/`}
        label={`${exam.fullName} (${exam.shortName})`}
      />
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-3 sm:px-4 py-4 sm:py-6 space-y-6">
      <ExamDirectoryJsonLd
        name={getExamH1(exam)}
        description={exam.seoMetadata.description}
        path={`/civil-services-exams/${exam.slug}/`}
        lastUpdated={exam.officialSources.lastVerifiedAt}
        alternateName={exam.aliases}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Civil Services Exams", path: "/civil-services-exams/" },
          { name: exam.shortName, path: `/civil-services-exams/${exam.slug}/` },
        ]}
        faqs={exam.faqs}
      />

      <ExamDetailView exam={exam} />

      <div className="no-print">
        <AdSlot slotId={SITE_CONFIG.adSlots.examPhotoBottom} format="horizontal" />
      </div>
    </div>
  );
}
