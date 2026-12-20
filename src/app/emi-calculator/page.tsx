import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ToolGuideSection } from "@/components/ToolGuideSection";
import { EmiTool } from "./EmiTool";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Loan EMI Calculator India — Home, Car & Personal Loan EMI",
  description:
    "Calculate your monthly EMI, total interest payable, and principal-to-interest breakdown for Home, Car, and Personal loans in India.",
  alternates: { canonical: `${SITE_CONFIG.domain}/emi-calculator/` },
};

export default function EmiCalculatorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-10 space-y-8">
      <SeoJsonLd
        name="Loan EMI Calculator India"
        description="Calculate monthly EMI and total interest for Home, Car, and Personal loans."
        path="/emi-calculator/"
        category="FinanceApplication"
      />

      <header className="space-y-2.5 max-w-3xl">
        <span className="inline-block rounded-full bg-purple-50 border border-purple-200 px-3 py-1 text-xs font-semibold text-purple-700">
          Home • Car • Personal Loan
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
          Loan EMI Calculator (India)
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Check your exact monthly EMI and how much total interest you pay over the loan tenure
          before signing with a bank or NBFC.
        </p>
      </header>

      <EmiTool />

      <AdSlot slotId={SITE_CONFIG.adSlots.emiBottom} format="horizontal" />

      <ToolGuideSection
        title="How Loan EMI Works in India"
        intro="Your Equated Monthly Instalment (EMI) combines both principal repayment and monthly interest on the reducing balance."
        points={[
          {
            heading: "Reducing Balance Method",
            text: "Indian banks calculate EMI on the reducing balance, meaning interest is higher in early years and principal share grows over time.",
          },
          {
            heading: "Prepayment Saves Massive Interest",
            text: "Paying even 1 extra EMI per year on a 20-year home loan can cut your tenure by several years.",
          },
        ]}
        faqs={[
          {
            q: "How is monthly EMI calculated?",
            a: "EMI = P × r × (1 + r)^n / ((1 + r)^n - 1), where P is loan amount, r is monthly interest rate (annual rate / 12 / 100), and n is total months.",
          },
          {
            q: "Does a longer tenure reduce total interest?",
            a: "No. A longer tenure lowers your monthly EMI, but significantly increases the total interest paid over the life of the loan.",
          },
        ]}
      />
    </div>
  );
}
