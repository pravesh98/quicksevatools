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
  const canonicalUrl = `${SITE_CONFIG.domain}/civil-services-exams/${exam.slug}/`;

  return {
    title: exam.seoMetadata.title,
    description: exam.seoMetadata.description,
    keywords: exam.seoMetadata.keywords,
    alternates: { canonical: canonicalUrl },
    ...(isAlias ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: exam.seoMetadata.title,
      description: exam.seoMetadata.description,
      url: canonicalUrl,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: exam.seoMetadata.title,
      description: exam.seoMetadata.description,
    },
  };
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
        name={`${exam.fullName} (${exam.shortName}) Pattern & Syllabus`}
        description={exam.seoMetadata.description}
        path={`/civil-services-exams/${exam.slug}/`}
        lastUpdated={exam.officialSources.lastVerifiedAt}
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
