import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { RentReceiptTool } from "./RentReceiptTool";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Rent Receipt Generator & HRA Calculator India (Free Printable PDF)",
  description:
    "Create monthly or quarterly HRA rent receipts with Indian Rupee amount-in-words, Landlord PAN, and ₹1 revenue stamp rules—plus a 3-rule HRA exemption calculator.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/rent-receipt-generator/`,
  },
};

export default function RentReceiptPage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "When is Landlord PAN mandatory on Indian rent receipts?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "If your total annual rent exceeds Rs. 1,00,000 (more than Rs. 8,333 per month), providing your landlord's PAN to your employer or in your ITR is mandatory to claim HRA exemption.",
        },
      },
      {
        "@type": "Question",
        name: "When do I need to paste a Rs. 1 revenue stamp on a rent receipt?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Under the Indian Stamp Act, a Rs. 1 revenue stamp is required only when rent above Rs. 5,000 is paid in cash. If you pay via UPI, NEFT, IMPS, or cheque, no revenue stamp is needed.",
        },
      },
      {
        "@type": "Question",
        name: "Can I claim HRA if I pay rent to my parents?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, provided your parents own the house, you actually transfer the rent (ideally via bank/UPI), you keep rent receipts, and your parents declare that rental income in their own ITR.",
        },
      },
      {
        "@type": "Question",
        name: "Which cities qualify for the 50% metro HRA limit?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Only Delhi, Mumbai, Kolkata, and Chennai qualify for 50% of Basic + DA. Cities like Bengaluru, Hyderabad, Pune, Gurugram, and Noida fall under the 40% non-metro limit under Income Tax Rule 2A.",
        },
      },
      {
        "@type": "Question",
        name: "Is HRA exemption available in the New Tax Regime?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Section 10(13A) HRA exemption can only be claimed if you opt for the Old Tax Regime.",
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
        name="Rent Receipt Generator & HRA Calculator"
        description="Create monthly or quarterly HRA rent receipt PDFs and calculate HRA tax exemption under Indian Income Tax Rule 2A."
        path="/rent-receipt-generator/"
        category="FinanceApplication"
      />

      <header className="space-y-2.5 max-w-3xl">
        <span className="inline-block rounded-full bg-purple-50 border border-purple-200 px-3 py-1 text-xs font-semibold text-purple-700">
          Section 10(13A) • HRA Proof &amp; Exemption
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
          Rent Receipt Generator &amp; HRA Exemption Calculator
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Preparing investment proofs for HR or filing your income tax return? Create clean,
          print-ready monthly rent receipts with Indian Rupee amount-in-words and verify your exact
          HRA tax exemption in seconds.
        </p>
      </header>

      <AdSlot slotId="3333333333" format="horizontal" />

      <RentReceiptTool />

      {/* Human-Readable Editorial Guide for SEO */}
      <article className="m-card p-6 sm:p-8 space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Everything Salaried Employees in India Should Know About HRA &amp; Rent Receipts
          </h2>
          <p>
            If you live in a rented flat or house and receive House Rent Allowance (HRA) as part of
            your salary, you can reduce your taxable income under{" "}
            <strong>Section 10(13A)</strong> of the Income Tax Act (Old Tax Regime). Most employers
            ask for monthly or quarterly rent receipts between January and March during proof
            submission.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">
              1. Landlord PAN Rule (₹1,00,000 Limit)
            </h3>
            <p className="text-sm text-slate-600">
              If your total rent for the financial year exceeds <strong>₹1,00,000</strong> (above
              ₹8,333 per month), you must mention your landlord&apos;s PAN on the receipts. If the
              landlord does not have a PAN, ask them for a signed self-declaration stating they do
              not hold one.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">
              2. ₹1 Revenue Stamp (Cash Payments Only)
            </h3>
            <p className="text-sm text-slate-600">
              You only need to affix a physical ₹1 revenue stamp (with the landlord&apos;s signature
              across it) if you pay <strong>more than ₹5,000 per receipt in cash</strong>. UPI,
              NEFT, IMPS, and cheque payments do <strong>not</strong> need a revenue stamp.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">
              3. Metro vs Non-Metro Cities (50% vs 40%)
            </h3>
            <p className="text-sm text-slate-600">
              Under Income Tax Rule 2A, only <strong>Delhi, Mumbai, Kolkata, and Chennai</strong>{" "}
              get the 50% Basic+DA cap. Fast-growing hubs like Bengaluru, Hyderabad, Pune,
              Gurugram, and Noida are treated as 40% non-metro cities.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">
              4. Paying Rent to Parents
            </h3>
            <p className="text-sm text-slate-600">
              Living with your parents in a house owned by them? You can still pay rent via bank
              transfer, generate rent receipts in their name, and claim HRA—just ensure they report
              the rental income in their ITR. (Rent paid to a spouse is not allowed.)
            </p>
          </div>
        </div>
      </article>

      <AdSlot slotId="4444444444" format="horizontal" />
    </div>
  );
}
