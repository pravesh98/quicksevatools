import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ToolGuideSection } from "@/components/ToolGuideSection";
import { ExamPhotoTool } from "@/app/exam-photo-resizer/ExamPhotoTool";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Passport Photo Cropper & Resizer Free Online (35×45 mm & 51×51 mm)",
  description:
    "Convert or change any picture to passport size online free. Crop and resize passport photos to 35×45 mm (India/Visa) or 51×51 mm (2×2 inch US Visa) in seconds.",
  keywords: [
    "passport photo cropper",
    "passport cropping tool",
    "resize passport photo",
    "convert photo to passport size",
    "change picture to passport size",
    "how to make passport size photo",
    "how to edit passport size photo",
    "51mm 51mm passport photo",
    "35x45 mm passport photo maker",
    "passport size photo free online",
  ],
  alternates: { canonical: `${SITE_CONFIG.domain}/passport-photo-resizer/` },
};

const PASSPORT_FAQS = [
  {
    q: "How to crop and resize a picture to passport size online?",
    a: "Upload any clear front-facing photo, pick 35×45 mm (India/Visa) or 51×51 mm (US 2×2 inch), adjust your crop and KB size, and download your passport photo free in seconds.",
  },
  {
    q: "How to convert a normal photo to 51×51 mm or 35×45 mm passport size?",
    a: "Use the preset selector to switch instantly between 35×45 mm (413×531 px at 300 DPI) for Indian Passport/Visa and 51×51 mm (2×2 inch / 600×600 px) for US Visa/OCI.",
  },
  {
    q: "Can I edit and compress my passport photo to exact KB?",
    a: "Yes. You can crop, set a clean white background, and compress your passport photograph to the exact KB limit required by online portals.",
  },
  {
    q: "What dimensions are 35×45 mm at 300 DPI?",
    a: "35 × 45 mm equals 413 × 531 pixels at 300 DPI (and 51 × 51 mm equals 600 × 600 pixels at 300 DPI).",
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
