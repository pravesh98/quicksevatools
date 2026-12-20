import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { TaxRegimeTool } from "./TaxRegimeTool";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Old vs New Tax Regime Calculator India (FY 2025-26 & FY 2026-27)",
  description:
    "Compare Indian Income Tax under the New Tax Regime (₹75,000 standard deduction & ₹12L rebate) vs Old Tax Regime (HRA, 80C, 80D, NPS) with 4% cess.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/tax-regime-calculator/`,
  },
};

export default function TaxRegimePage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Who pays zero income tax under the New Tax Regime?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Under the revised New Tax Regime slabs, resident individuals with taxable income up to Rs. 12,00,000 pay zero tax due to Section 87A rebate. For salaried employees, adding the Rs. 75,000 standard deduction means zero tax up to Rs. 12,75,000 gross salary.",
        },
      },
      {
        "@type": "Question",
        name: "When does the Old Tax Regime still save more money?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The Old Tax Regime usually beats the New Regime only when your combined HRA exemption, Section 80C (Rs. 1.5L), 80D health insurance, home loan interest, and NPS deductions are high enough to offset the lower New Regime slab rates.",
        },
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-10 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <SeoJsonLd
        name="Old vs New Tax Regime Calculator"
        description="Compare Indian Income Tax under the New Tax Regime and Old Tax Regime with Standard Deduction, HRA, 80C, 80D, and 4% cess."
        path="/tax-regime-calculator/"
        category="FinanceApplication"
      />

      <header className="space-y-2.5 max-w-3xl">
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
          Old vs New Tax Regime Calculator (India)
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Unsure whether to pick the New Tax Regime or claim HRA, 80C, and 80D under the Old
          Regime? Enter your salary and deductions below for an instant side-by-side comparison.
        </p>
      </header>

      <TaxRegimeTool />

      <AdSlot slotId={SITE_CONFIG.adSlots.taxRegimeBottom} format="horizontal" />

      <article className="m-card p-6 sm:p-8 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">
          How to Choose Between Old and New Tax Regimes
        </h2>
        <p className="text-sm text-slate-600">
          The New Tax Regime offers a <strong>₹75,000 standard deduction</strong> for salaried
          employees and zero tax up to ₹12,00,000 taxable income (₹12.75 lakh gross salary) under
          Section 87A, with no paperwork required. The Old Regime is only worth choosing if your
          total deductions (HRA + 80C + 80D + NPS + home loan) are substantial.
        </p>
      </article>
    </div>
  );
}
