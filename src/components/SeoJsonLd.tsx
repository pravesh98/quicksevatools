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

export function ExamDirectoryJsonLd({
  name,
  description,
  path,
  lastUpdated,
  alternateName,
  breadcrumbs,
  faqs,
  collectionItems,
  digitalDocument,
}: {
  name: string;
  description: string;
  path: string;
  lastUpdated?: string;
  alternateName?: string[];
  breadcrumbs: Array<{ name: string; path: string }>;
  faqs?: Array<{ q: string; a: string }>;
  collectionItems?: Array<{ name: string; path: string }>;
  digitalDocument?: { name: string; description: string; year: number; language: string };
}) {
  const url = `${SITE_CONFIG.domain}${path}`;
  const webPageLd = {
    "@context": "https://schema.org",
    "@type": collectionItems ? "CollectionPage" : "WebPage",
    name,
    url,
    description,
    ...(alternateName && alternateName.length > 0 ? { alternateName } : {}),
    ...(lastUpdated ? { dateModified: lastUpdated } : {}),
    isPartOf: {
      "@type": "WebSite",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.domain,
    },
    ...(collectionItems && collectionItems.length > 0
      ? {
          mainEntity: {
            "@type": "ItemList",
            itemListElement: collectionItems.map((item, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: item.name,
              url: `${SITE_CONFIG.domain}${item.path}`,
            })),
          },
        }
      : {}),
  };

  const documentLd = digitalDocument
    ? {
        "@context": "https://schema.org",
        "@type": "DigitalDocument",
        name: digitalDocument.name,
        description: digitalDocument.description,
        url,
        inLanguage: digitalDocument.language,
        datePublished: String(digitalDocument.year),
        encodingFormat: "text/html",
      }
    : null;

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${SITE_CONFIG.domain}${crumb.path}`,
    })),
  };

  const faqLd =
    faqs && faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {documentLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(documentLd) }}
        />
      )}
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}
    </>
  );
}
