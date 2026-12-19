import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of Use for ${SITE_CONFIG.name}.`,
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 space-y-4 text-sm text-slate-700 leading-relaxed">
      <h1 className="text-3xl font-extrabold text-slate-900">Terms of Use</h1>
      <p>
        All tools on {SITE_CONFIG.name} are provided free of charge &ldquo;as is&rdquo; for personal and
        informational use. Please verify official exam portal dimensions or tax calculations before final submission.
      </p>
    </div>
  );
}
