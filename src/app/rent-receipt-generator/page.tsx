import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { RentReceiptTool } from "./RentReceiptTool";

export const metadata: Metadata = {
  title: "Free Rent Receipt Generator India & HRA Calculator (PDF)",
  description:
    "Generate printable HRA tax-ready rent receipts in PDF format and calculate your monthly HRA exemption under Indian Income Tax rules—100% private, zero sign-up.",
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
          text: "If your annual rent exceeds Rs. 1,00,000 (Rs. 8,333/month), your employer requires the landlord's PAN to claim HRA exemption.",
        },
      },
      {
        "@type": "Question",
        name: "Are my rent receipt details saved on a server?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. The PDF is generated 100% locally inside your browser using pdf-lib.",
        },
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
          Rent Receipt Generator &amp; HRA Calculator
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Create HRA-ready monthly or quarterly rent receipt PDFs in seconds—processed locally in your browser.
        </p>
      </div>

      <AdSlot slotId="3333333333" format="horizontal" />
      <RentReceiptTool />

      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 text-sm text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">How HRA Rent Receipts Work in India</h2>
        <p>
          Salaried employees living in rented accommodation can claim House Rent Allowance (HRA) tax exemption
          under Section 10(13A) of the Income Tax Act (Old Regime) by submitting rent receipts to HR.
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Landlord PAN:</strong> Mandatory if annual rent exceeds ₹1,00,000.</li>
          <li><strong>Revenue Stamp:</strong> Required only if rent above ₹5,000 is paid in cash (not needed for UPI/bank transfer).</li>
        </ul>
      </section>
      <AdSlot slotId="4444444444" format="horizontal" />
    </div>
  );
}
