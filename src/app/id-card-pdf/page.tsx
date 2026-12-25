import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ToolGuideSection } from "@/components/ToolGuideSection";
import { ImageToPdfTool } from "@/app/image-to-pdf/ImageToPdfTool";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Aadhaar & PAN Card Front-Back to A4 PDF Free Online",
  description:
    "Convert Front and Back photos of your Aadhaar card, PAN, Voter ID, or Driving License cleanly onto one printable A4 PDF page — 100% private in your browser.",
  keywords: [
    "aadhar card pdf maker",
    "aadhaar card front back pdf",
    "aadhar card online pdf print",
    "combine id card front and back to pdf",
    "pan card a4 pdf",
  ],
  alternates: { canonical: `${SITE_CONFIG.domain}/id-card-pdf/` },
};

const ID_CARD_FAQS = [
  {
    q: "Which photo should I upload first?",
    a: "Upload the Front side first and Back side second (or use the up/down arrows to swap them).",
  },
  {
    q: "Does this download e-Aadhaar or XML from UIDAI?",
    a: "No — official e-Aadhaar PDF or offline XML downloads happen only on UIDAI's official portal (myaadhaar.uidai.gov.in). Once you have your card images, this tool formats Front & Back onto a clean 1-page A4 PDF locally in your browser.",
  },
  {
    q: "Are my Aadhaar or PAN photos uploaded to a server?",
    a: "Never. Your ID card images are processed 100% locally inside your browser and never leave your device.",
  },
];

export default function IdCardPdfPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ID_CARD_FAQS.map((f) => ({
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
        name="Aadhaar & PAN Front-Back to A4 PDF"
        description="Combine Front and Back of an ID card onto a single A4 PDF page."
        path="/id-card-pdf/"
      />
      <ImageToPdfTool initialLayout="id_card" />
      <AdSlot slotId={SITE_CONFIG.adSlots.imageToPdfBottom} format="horizontal" />
      <ToolGuideSection
        title="How to Put Front & Back of Aadhaar / PAN on 1 A4 PDF Page"
        intro="Perfect for bank KYC, rent agreements, HR onboarding, and clean A4 printouts."
        points={[
          { heading: "2-Up A4 Alignment", text: "Automatically centers the front photo in the top half and back photo in the bottom half of an A4 sheet." },
          { heading: "Works with Phone Photos", text: "Supports JPG, PNG, and WebP photos straight from your phone gallery." },
        ]}
        faqs={ID_CARD_FAQS}
      />
    </div>
  );
}
