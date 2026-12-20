import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SITE_CONFIG, TOOLS, type ToolItem } from "@/lib/siteConfig";

export const metadata: Metadata = {
  alternates: {
    canonical: `${SITE_CONFIG.domain}/`,
  },
};

const ACCENT_STYLES: Record<ToolItem["accent"], { border: string; tag: string; link: string }> = {
  teal: {
    border: "border-t-teal-600",
    tag: "text-teal-700 bg-teal-50",
    link: "text-teal-700 group-hover:text-teal-800",
  },
  rose: {
    border: "border-t-rose-600",
    tag: "text-rose-700 bg-rose-50",
    link: "text-rose-700 group-hover:text-rose-800",
  },
  emerald: {
    border: "border-t-emerald-600",
    tag: "text-emerald-700 bg-emerald-50",
    link: "text-emerald-700 group-hover:text-emerald-800",
  },
  sky: {
    border: "border-t-sky-600",
    tag: "text-sky-700 bg-sky-50",
    link: "text-sky-700 group-hover:text-sky-800",
  },
  amber: {
    border: "border-t-amber-600",
    tag: "text-amber-800 bg-amber-50",
    link: "text-amber-700 group-hover:text-amber-800",
  },
  indigo: {
    border: "border-t-indigo-600",
    tag: "text-indigo-700 bg-indigo-50",
    link: "text-indigo-700 group-hover:text-indigo-800",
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

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Editorial Hero */}
      <section className="max-w-3xl space-y-4">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
          Practical paperwork, tax &amp; photo helpers for India.
        </h1>
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
          Create HR-ready rent receipts, compare Old vs New income tax, combine bank PDFs, put ID
          cards onto an A4 sheet, or resize exam photos to exact KB limits without sign-ups or
          watermarks.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          {TOOLS.slice(0, 4).map((t) => (
            <Link
              key={t.slug}
              href={t.slug}
              className="inline-flex items-center min-h-[40px] rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:border-slate-400 hover:text-slate-900 transition-colors"
            >
              {t.navLabel}
            </Link>
          ))}
        </div>
      </section>

      <AdSlot slotId="1111111111" format="horizontal" />

      {/* 6-Card Category-Accented Grid */}
      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map((tool) => {
          const style = ACCENT_STYLES[tool.accent];
          return (
            <Link
              key={tool.slug}
              href={tool.slug}
              className={`group rounded-xl border border-slate-200 border-t-4 ${style.border} bg-white p-5 sm:p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className={`rounded px-2 py-0.5 text-[11px] font-bold ${style.tag}`}>
                    {tool.category}
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                  {tool.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">{tool.shortDesc}</p>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                <div className="text-[11px] font-medium text-slate-400">{tool.specs}</div>
                <div className={`text-sm font-bold flex items-center gap-1.5 ${style.link}`}>
                  <span>{tool.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </Link>
          );
        })}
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
              color: "text-sky-700",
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
                  <Link href="/image-to-pdf/" className="font-semibold text-sky-700 hover:underline">
                    Create PDF →
                  </Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <AdSlot slotId="2222222222" format="horizontal" />
    </div>
  );
}
