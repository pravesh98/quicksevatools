import { SITE_CONFIG } from "@/lib/siteConfig";

export function SeoJsonLd({
  name,
  description,
  path,
  category = "UtilitiesApplication",
  breadcrumbs,
}: {
  name: string;
  description: string;
  path: string;
  category?: string;
  breadcrumbs?: Array<{ name: string; path: string }>;
}) {
  const url = `${SITE_CONFIG.domain}${path}`;
  const webAppLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    url,
    description,
    applicationCategory: category,
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
  };

  const breadcrumbItems = breadcrumbs?.length
    ? breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: `${SITE_CONFIG.domain}${crumb.path}`,
      }))
    : [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_CONFIG.domain}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name,
          item: url,
        },
      ];

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </>
  );
}

export function PyqQuestionsJsonLd({
  paperName,
  path,
  questions,
}: {
  paperName: string;
  path: string;
  questions: Array<{ question: string; answerText: string }>;
}) {
  if (questions.length === 0) return null;
  const quizLd = {
    "@context": "https://schema.org",
    "@type": "Quiz",
    name: paperName,
    url: `${SITE_CONFIG.domain}${path}`,
    educationalAlignment: {
      "@type": "AlignmentObject",
      alignmentType: "educationalSubject",
      targetName: "Civil Services Examination",
    },
    hasPart: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      text: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answerText,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(quizLd) }}
    />
  );
}
