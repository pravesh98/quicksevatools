import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ToolGuideSection } from "@/components/ToolGuideSection";
import { SipTool } from "./SipTool";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "SIP & Lumpsum Mutual Fund Calculator India",
  description:
    "Calculate estimated mutual fund returns for Monthly SIP and One-Time Lumpsum investments in India with compounding breakdown.",
  alternates: { canonical: `${SITE_CONFIG.domain}/sip-calculator/` },
};

export default function SipCalculatorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-10 space-y-8">
      <SeoJsonLd
        name="SIP & Lumpsum Calculator India"
        description="Calculate mutual fund SIP and Lumpsum returns with compounding."
        path="/sip-calculator/"
        category="FinanceApplication"
      />

      <header className="space-y-2.5 max-w-3xl">
        <span className="inline-block rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-700">
          Mutual Funds • Compounding
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
          SIP &amp; Lumpsum Return Calculator
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Estimate how much wealth your monthly SIP or one-time mutual fund investment can build
          over 5, 10, or 20 years.
        </p>
      </header>

      <SipTool />

      <AdSlot slotId={SITE_CONFIG.adSlots.sipBottom} format="horizontal" />

      <ToolGuideSection
        title="How Mutual Fund SIP Compounding Works"
        intro="A Systematic Investment Plan (SIP) invests a fixed sum every month, averaging out market ups and downs through rupee-cost averaging."
        points={[
          {
            heading: "Power of Starting Early",
            text: "Even a modest ₹5,000–₹10,000 monthly SIP grows rapidly after year 10 because returns start earning returns.",
          },
          {
            heading: "SIP vs Lumpsum",
            text: "SIP works best for monthly salaried income, while Lumpsum suits bonuses or idle cash invested for the long term.",
          },
        ]}
        faqs={[
          {
            q: "What return rate should I enter for equity mutual funds?",
            a: "Long-term diversified Indian equity mutual funds are commonly modeled around 10% to 12% per annum, though actual market returns vary.",
          },
          {
            q: "Can I use this for ELSS tax-saving funds?",
            a: "Yes. ELSS mutual funds (with a 3-year lock-in and Section 80C benefit under Old Regime) compound the same way.",
          },
        ]}
      />
    </div>
  );
}
