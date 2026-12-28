import Link from "next/link";
import { TOOLS, DIRECT_TOOLS } from "@/lib/siteConfig";

export interface GuidePoint {
  heading: string;
  text: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export function ToolGuideSection({
  title,
  intro,
  points,
  faqs,
}: {
  title: string;
  intro: string;
  points: GuidePoint[];
  faqs: FaqItem[];
}) {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <section className="m-card p-5 sm:p-8 space-y-6 text-sm text-slate-700 leading-relaxed">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />

      <div className="space-y-2">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900">{title}</h2>
        <p className="text-slate-600">{intro}</p>
      </div>

      {points.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {points.map((pt) => (
            <div key={pt.heading} className="rounded-xl bg-slate-50 border border-slate-100 p-4 space-y-1">
              <h3 className="font-bold text-slate-900 text-sm">{pt.heading}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{pt.text}</p>
            </div>
          ))}
        </div>
      )}

      {faqs.length > 0 && (
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <h3 className="text-sm font-bold text-slate-900">Frequently Asked Questions</h3>
          <div className="divide-y divide-slate-100">
            {faqs.map((f) => (
              <details key={f.q} className="group py-2.5">
                <summary className="cursor-pointer list-none font-semibold text-slate-800 flex items-center justify-between gap-3 text-xs sm:text-sm">
                  <span>{f.q}</span>
                  <span className="text-slate-400 group-open:rotate-45 transition-transform text-base">+</span>
                </summary>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      )}

      {/* Internal Cross-Linking for SEO & User Discovery */}
      <div className="space-y-3 pt-4 border-t border-slate-100">
        <h3 className="text-sm font-bold text-slate-900">More Free QuickSevaTool Helpers</h3>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ...DIRECT_TOOLS.filter((t) =>
              [
                "/passport-photo-resizer/",
                "/id-card-pdf/",
                "/upsc-photo-resizer/",
                "/ssc-photo-resizer/",
                "/merge-pdf/",
                "/compress-pdf/",
              ].includes(t.slug)
            ).map((t) => ({ slug: t.slug, title: t.title, specs: t.specs })),
            ...TOOLS.filter((t) =>
              ["/rent-receipt-generator/", "/image-to-pdf/", "/tax-regime-calculator/"].includes(t.slug)
            ).map((t) => ({ slug: t.slug, title: t.title, specs: t.specs })),
          ].map((tool) => (
            <Link
              key={tool.slug}
              href={tool.slug}
              className="rounded-xl border border-slate-200/80 bg-slate-50/70 hover:bg-white hover:border-teal-300 px-3.5 py-2.5 transition-all block"
            >
              <div className="text-xs font-bold text-slate-900 line-clamp-1">{tool.title}</div>
              <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">{tool.specs}</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
