import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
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
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-10 space-y-10">
      <SeoJsonLd
        name="HRA Exemption Calculator India"
        description="Calculate your monthly and annual HRA tax exemption under Indian Income Tax Rule 2A."
        path="/hra-calculator/"
        category="FinanceApplication"
      />
      <RentReceiptTool initialTab="hra" />
      <AdSlot slotId={SITE_CONFIG.adSlots.rentReceiptBottom} format="horizontal" />
    </div>
  );
}
