import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ToolGuideSection } from "@/components/ToolGuideSection";
import { ExamPhotoTool } from "@/app/exam-photo-resizer/ExamPhotoTool";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "How to Make Passport Size Photo Free Online (35×45 mm India & Visa)",
  description:
    "Convert any photo to passport size online free in seconds. Resize to 35×45 mm (413×531 px) with crisp white background for Indian Passport, Visa, Saudi Passport & PAN.",
  keywords: [
    "how to make passport size photo",
    "passport size photo free online",
    "how to convert photo to passport size",
    "passport size photograph",
    "35x45 mm passport photo maker",
    "indian passport photo resizer",
    "saudi passport photo size",
  ],
  alternates: { canonical: `${SITE_CONFIG.domain}/passport-photo-resizer/` },
};

const PASSPORT_FAQS = [
  {
    q: "How to make a passport size photo online from a phone photo?",
    a: "Upload any clear front-facing photo from your phone, keep the 35×45 mm Passport preset selected, adjust crop/KB size if needed, and download instantly — 100% free in your browser.",
  },
  {
    q: "How to convert a normal photo to passport size (35×45 mm)?",
    a: "Choose the Passport preset to automatically crop and resize your portrait to 35 × 45 mm (413 × 531 pixels at 300 DPI) with exact KB control.",
  },
  {
    q: "Does this work for Indian Passport, Visa, and Saudi Passport sizes?",
    a: "Yes. 35×45 mm is the standard size for Indian Passport Seva, Schengen/UK visas, and GCC/Saudi passport applications, and you can also switch to 2×2 inch (51×51 mm) for US visas.",
  },
  {
    q: "What dimensions are 35×45 mm at 300 DPI?",
    a: "35 × 45 mm equals 413 × 531 pixels at 300 DPI.",
  },
];

export default function PassportPhotoPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PASSPORT_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SeoJsonLd
        name="Passport Size Photo Maker Free Online"
        description="Convert any photo to official 35x45 mm passport size online free."
        path="/passport-photo-resizer/"
      />
      <ExamPhotoTool initialPreset="passport" />
      <AdSlot slotId={SITE_CONFIG.adSlots.examPhotoBottom} format="horizontal" />
      <ToolGuideSection
        title="How to Make & Convert Any Photo to Passport Size Online"
        intro="Formats your portrait to standard 35 × 45 mm (413 × 531 px) proportions for Passport Seva, Visa, and GCC/Saudi applications."
        points={[
          { heading: "Step 1: Upload Any Clear Photo", text: "Pick a straight front-facing portrait with both ears visible and even lighting." },
          { heading: "Step 2: Plain White Background", text: "Avoid patterned walls or dark shadows for Passport Seva and visa uploads." },
          { heading: "Step 3: Instant Exact-KB Download", text: "Download your resized passport photograph immediately — zero watermarks and zero server upload." },
        ]}
        faqs={PASSPORT_FAQS}
      />
    </div>
  );
}
