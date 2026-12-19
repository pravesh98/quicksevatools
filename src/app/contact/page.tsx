import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${SITE_CONFIG.name} for support, feedback, or advertising inquiries.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 space-y-4 text-sm text-slate-700 leading-relaxed">
      <h1 className="text-3xl font-extrabold text-slate-900">Contact Us</h1>
      <p>
        Have a feature request, bug report, or feedback? Reach us directly at{" "}
        <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-sky-600 underline font-medium">
          {SITE_CONFIG.contactEmail}
        </a>.
      </p>
    </div>
  );
}
