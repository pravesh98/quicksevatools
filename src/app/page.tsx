import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { ToolDirectory } from "@/components/ToolDirectory";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "QuickSevaTool — Free Passport Photo Maker, Rent Receipt, PDF & Exam Photo Tools",
  description:
    "Free, browser-private Indian utilities: Passport Size Photo Cropper & Resizer (35×45 mm & 51×51 mm), HRA Rent Receipt PDF, Merge/Compress PDF, Image to PDF, and UPSC/SSC Photo Resizer.",
  keywords: [
    "passport size photo free online",
    "passport photo cropper",
    "rent receipt generator india",
    "convert photo to pdf free",
    "merge compress pdf online free",
    "upsc ssc photo resizer kb",
    "aadhaar pan front back pdf",
  ],
  alternates: {
    canonical: `${SITE_CONFIG.domain}/`,
  },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.domain,
    description: SITE_CONFIG.tagline,
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "When is Landlord PAN required on Indian rent receipts?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Landlord PAN is mandatory if your total annual rent exceeds Rs. 1,00,000 (above Rs. 8,333 per month) when claiming HRA exemption.",
        },
      },
      {
        "@type": "Question",
        name: "How do I put Front and Back of Aadhaar or PAN on one PDF page?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Use QuickSevaTool's ID Card to PDF helper, choose the 2-Up Front & Back layout, upload both images, and download a single A4 PDF.",
        },
      },
      {
        "@type": "Question",
        name: "What photo size does SSC and UPSC require?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "SSC requires a 3.5x4.5 cm JPG under 50 KB (signature under 20 KB). UPSC accepts 550x550 px JPGs between 20 KB and 300 KB.",
        },
      },
      {
        "@type": "Question",
        name: "How do I convert a normal photo to passport size online free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Open QuickSevaTool's Passport Photo Cropper, upload your portrait, pick 35x45 mm (India/Visa) or 51x51 mm (US 2x2 inch), and download in exact KB free in your browser.",
        },
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />

      <h1 className="sr-only">QuickSevaTool — Free Tax, PDF &amp; Photo Tools</h1>

      {/* Searchable & Categorized Directory */}
      <ToolDirectory />

      {/* Civil Services & State PCS PYQ Showcase Banner */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-2.5 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-teal-800">
            <span>Prelims + Mains • Year-Wise Papers</span>
          </div>
          <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight text-slate-900">
            UPSC &amp; State PCS Previous Year Question Papers (PYQ &amp; PDF)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Browse UPSC CSE, UPPSC, HPSC, BPSC, JPSC, and WBCS Prelims &amp; Mains question papers — practice online, view official PDFs, or print question papers.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {[
              { href: "/civil-services-exams/upsc/pyq/", label: "UPSC CSE" },
              { href: "/civil-services-exams/uppsc/pyq/", label: "UPPSC" },
              { href: "/civil-services-exams/hpsc/pyq/", label: "HPSC HCS" },
              { href: "/civil-services-exams/bpsc/pyq/", label: "BPSC" },
              { href: "/civil-services-exams/jpsc/pyq/", label: "JPSC" },
              { href: "/civil-services-exams/wbcs/pyq/", label: "WBCS" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-1 rounded-full bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 text-xs font-semibold text-slate-700 hover:text-teal-800 transition-colors"
              >
                {item.label} →
              </Link>
            ))}
          </div>
        </div>
        <Link
          href="/pyq/"
          className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm transition-colors shadow-xs"
        >
          <span>Browse PYQ Papers</span>
          <span>→</span>
        </Link>
      </section>

      {/* Useful At-a-Glance Reference Table (High SEO & Human Value) */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-8 space-y-5">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">
            Quick Indian Rules &amp; Portal Limits Reference
          </h2>
          <p className="text-sm text-slate-600">
            Common thresholds salaried employees, students, and applicants check before submitting
            documents.
          </p>
        </div>

        {/* Mobile Stacked Reference Cards */}
        <div className="grid gap-3 md:hidden">
          {[
            {
              title: "HRA Rent Receipts",
              desc: "Landlord PAN mandatory if annual rent exceeds ₹1,00,000; ₹1 revenue stamp only for cash > ₹5,000.",
              href: "/rent-receipt-generator/",
              cta: "Open →",
              color: "text-teal-700",
            },
            {
              title: "New Tax Regime",
              desc: "₹75,000 standard deduction for salaried; zero tax up to ₹12,00,000 taxable income.",
              href: "/tax-regime-calculator/",
              cta: "Compare →",
              color: "text-rose-700",
            },
            {
              title: "SSC Photo & Signature",
              desc: "3.5 × 4.5 cm JPG under 50 KB; Signature under 20 KB.",
              href: "/exam-photo-resizer/",
              cta: "Resize →",
              color: "text-amber-700",
            },
            {
              title: "Aadhaar / PAN KYC",
              desc: "Front & back placed cleanly on one A4 PDF page for printing or uploads.",
              href: "/image-to-pdf/",
              cta: "Create PDF →",
              color: "text-purple-700",
            },
          ].map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5 block"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-slate-900 text-sm">{item.title}</span>
                <span className={`text-xs font-bold ${item.color}`}>{item.cta}</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
            </Link>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-semibold">
                <th className="py-2.5 pr-4">Task / Portal</th>
                <th className="py-2.5 pr-4">Key Requirement</th>
                <th className="py-2.5">Helper</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-900">HRA Rent Receipts</td>
                <td className="py-3 pr-4">
                  Landlord PAN mandatory if annual rent exceeds ₹1,00,000; ₹1 revenue stamp only
                  for cash &gt; ₹5,000.
                </td>
                <td className="py-3 whitespace-nowrap">
                  <Link href="/rent-receipt-generator/" className="font-semibold text-teal-700 hover:underline">
                    Open →
                  </Link>
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-900">New Tax Regime</td>
                <td className="py-3 pr-4">
                  ₹75,000 standard deduction for salaried; zero tax up to ₹12,00,000 taxable income.
                </td>
                <td className="py-3 whitespace-nowrap">
                  <Link href="/tax-regime-calculator/" className="font-semibold text-rose-700 hover:underline">
                    Compare →
                  </Link>
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-900">SSC Photo &amp; Signature</td>
                <td className="py-3 pr-4">
                  3.5 × 4.5 cm JPG under 50 KB; Signature under 20 KB.
                </td>
                <td className="py-3 whitespace-nowrap">
                  <Link href="/exam-photo-resizer/" className="font-semibold text-amber-700 hover:underline">
                    Resize →
                  </Link>
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-900">Aadhaar / PAN KYC</td>
                <td className="py-3 pr-4">
                  Front &amp; back placed cleanly on one A4 PDF page for printing or uploads.
                </td>
                <td className="py-3 whitespace-nowrap">
                  <Link href="/image-to-pdf/" className="font-semibold text-purple-700 hover:underline">
                    Create PDF →
                  </Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <AdSlot slotId={SITE_CONFIG.adSlots.homeBottom} format="horizontal" />
    </div>
  );
}
