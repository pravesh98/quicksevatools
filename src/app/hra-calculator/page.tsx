import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ToolGuideSection } from "@/components/ToolGuideSection";
import { RentReceiptTool } from "@/app/rent-receipt-generator/RentReceiptTool";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "HRA Calculator India — Calculate Tax-Exempt HRA (Rule 2A)",
  description:
    "Calculate your exact Section 10(13A) HRA tax exemption and taxable HRA for Metro (50%) and Non-Metro (40%) cities under the Old Tax Regime.",
  alternates: { canonical: `${SITE_CONFIG.domain}/hra-calculator/` },
};

export default function HraCalculatorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-10 space-y-8">
      <SeoJsonLd
        name="HRA Exemption Calculator India"
        description="Calculate your monthly and annual HRA tax exemption under Indian Income Tax Rule 2A."
        path="/hra-calculator/"
        category="FinanceApplication"
      />
      <RentReceiptTool initialTab="hra" />
      <AdSlot slotId={SITE_CONFIG.adSlots.rentReceiptBottom} format="horizontal" />
      <ToolGuideSection
        title="How HRA Tax Exemption Is Calculated (Rule 2A)"
        intro="Under Section 10(13A) of the Income Tax Act (Old Tax Regime), your exempt HRA is the lowest of three amounts."
        points={[
          { heading: "Metro vs Non-Metro", text: "Delhi, Mumbai, Kolkata, and Chennai qualify for 50% of (Basic + DA). All other cities including Bengaluru, Hyderabad, Pune, and Noida use 40%." },
          { heading: "Old Tax Regime Only", text: "HRA exemption cannot be claimed under the New Tax Regime." },
        ]}
        faqs={[
          { q: "What is included in salary for HRA calculation?", a: "Basic Salary plus Dearness Allowance (DA, if part of retirement benefits)." },
          { q: "Do I need Landlord PAN for HRA?", a: "Yes, if your annual rent exceeds Rs. 1,00,000 (Rs. 8,333/month)." },
        ]}
      />
    </div>
  );
}
