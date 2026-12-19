import Link from "next/link";
import { FileText, Image as ImageIcon, Receipt, Crop, ShieldCheck, Zap, Lock, CheckCircle2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SITE_CONFIG, TOOLS } from "@/lib/siteConfig";

const ICONS = [Receipt, FileText, Crop, ImageIcon];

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

      {/* Human-Centric Hero */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200 px-3.5 py-1 text-xs font-semibold text-sky-700">
          Made for Everyday Indian Workflows • Works Offline on Your Phone
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
          Everyday Paperwork &amp; Photo Tasks,{" "}
          <span className="text-sky-600">Done in Seconds</span>
        </h1>
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
          Whether you are submitting rent receipts to HR for HRA tax exemption, combining bank
          statements for a loan, resizing a UPSC/SSC exam photo, or formatting a LinkedIn post—get
          it done cleanly right on your own device without sign-ups or file uploads.
        </p>
      </section>

      <AdSlot slotId="1111111111" format="horizontal" />

      {/* 4 Human-Centric Cards */}
      <section className="grid gap-5 sm:grid-cols-2">
        {TOOLS.map((tool, idx) => {
          const Icon = ICONS[idx] || FileText;
          return (
            <Link
              key={tool.slug}
              href={tool.slug}
              className="m-card group p-5 sm:p-6 hover:border-sky-300 hover:shadow-md transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-600 border border-sky-100">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-600">
                    {tool.badge}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                  {tool.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">{tool.shortDesc}</p>
              </div>
              <div className="text-sm font-semibold text-sky-600 flex items-center gap-1 pt-1">
                {tool.ctaLabel} →
              </div>
            </Link>
          );
        })}
      </section>

      {/* Why People Prefer On-Device Processing */}
      <section className="m-card p-6 sm:p-8 space-y-6">
        <div className="max-w-2xl space-y-1.5">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Why keep personal documents on your own phone?
          </h2>
          <p className="text-sm text-slate-600">
            Salary details, landlord PAN numbers, Aadhaar PDFs, and passport photos shouldn&apos;t
            sit on random third-party servers.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <div className="space-y-1.5">
            <Lock className="h-5 w-5 text-emerald-600" />
            <h3 className="font-bold text-slate-900">100% Private on Your Device</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Every PDF, receipt, and image is generated right inside your browser memory. Nothing
              is uploaded or stored.
            </p>
          </div>
          <div className="space-y-1.5">
            <Zap className="h-5 w-5 text-sky-600" />
            <h3 className="font-bold text-slate-900">No Sign-Ups or Spam</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              No email verification, no watermarks, and no daily limits. Open the page, finish your
              work, and download immediately.
            </p>
          </div>
          <div className="space-y-1.5">
            <ShieldCheck className="h-5 w-5 text-amber-600" />
            <h3 className="font-bold text-slate-900">Built Around Indian Rules</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Includes Section 10(13A) HRA 3-rule math, ₹1 lakh PAN alerts, ₹5,000 revenue stamp
              checks, and UPSC/SSC KB limits.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Checklist for Visitors */}
      <section className="rounded-2xl bg-sky-50/70 border border-sky-200 p-6 sm:p-8 space-y-3">
        <h2 className="text-lg font-bold text-slate-900">Popular Tasks People Complete Here</h2>
        <div className="grid gap-2.5 sm:grid-cols-2 text-sm text-slate-700">
          <div className="flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 text-sky-600 mt-0.5 shrink-0" />
            <span>Generate 12 separate monthly rent receipts in one A4 PDF for year-end HR proof</span>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 text-sky-600 mt-0.5 shrink-0" />
            <span>Compare Metro (50%) vs Non-Metro (40%) HRA tax exemption before choosing Old Regime</span>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 text-sky-600 mt-0.5 shrink-0" />
            <span>Combine 6-month salary slips or bank statements into a single clean PDF</span>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 text-sky-600 mt-0.5 shrink-0" />
            <span>Compress SSC/UPSC photo under 50 KB and signature under 20 KB without blur</span>
          </div>
        </div>
      </section>

      <AdSlot slotId="2222222222" format="horizontal" />
    </div>
  );
}
