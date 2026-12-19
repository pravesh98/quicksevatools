import Link from "next/link";
import { FileText, Image as ImageIcon, Receipt, Crop, ShieldCheck, Zap, Lock } from "lucide-react";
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
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200 px-3.5 py-1 text-xs font-semibold text-sky-700">
          100% Free • Runs Locally in Your Browser
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          Everyday Indian Utility Tools —{" "}
          <span className="text-sky-600">Fast, Free &amp; Private</span>
        </h1>
        <p className="text-slate-600 text-base sm:text-lg">
          Generate HRA rent receipt PDFs, merge/split PDFs, resize UPSC/SSC/Passport photos to exact KB,
          and crop images for Reels &amp; LinkedIn — without uploading your files to any server.
        </p>
      </section>

      <AdSlot slotId="1111111111" format="horizontal" label="Top Banner Ad" />

      {/* 4 Tool Cards */}
      <section className="grid gap-6 sm:grid-cols-2">
        {TOOLS.map((tool, idx) => {
          const Icon = ICONS[idx] || FileText;
          return (
            <Link
              key={tool.slug}
              href={tool.slug}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-sky-300 hover:shadow-md transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-600 border border-sky-100">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                    {tool.badge}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                  {tool.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">{tool.shortDesc}</p>
              </div>
              <div className="text-sm font-semibold text-sky-600 flex items-center gap-1">
                Open Tool →
              </div>
            </Link>
          );
        })}
      </section>

      {/* Why Browser-Only */}
      <section className="grid gap-5 md:grid-cols-3 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="space-y-1.5">
          <Lock className="h-5 w-5 text-emerald-600" />
          <h3 className="font-bold text-slate-900">Zero Server Uploads</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Your PAN, Aadhaar/Passport photos, and PDFs never leave your phone or laptop.
          </p>
        </div>
        <div className="space-y-1.5">
          <Zap className="h-5 w-5 text-sky-600" />
          <h3 className="font-bold text-slate-900">Instant Processing</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            No queues, no sign-ups, no daily limits. Works even on slow connections once loaded.
          </p>
        </div>
        <div className="space-y-1.5">
          <ShieldCheck className="h-5 w-5 text-amber-600" />
          <h3 className="font-bold text-slate-900">Built for Indian Forms</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Pre-configured for HRA tax rules, UPSC/SSC/Passport photo KB limits, and Indian social ratios.
          </p>
        </div>
      </section>

      <AdSlot slotId="2222222222" format="horizontal" label="Bottom Banner Ad" />
    </div>
  );
}
