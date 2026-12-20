import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name} covering local file processing, analytics, and Google AdSense.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 space-y-4 text-sm text-slate-700 leading-relaxed">
      <h1 className="text-3xl font-extrabold text-slate-900">Privacy Policy</h1>
      <p>
        <strong>Local Processing:</strong> {SITE_CONFIG.name} processes all PDFs, photos, and rent receipt
        data locally in your web browser. We do not upload, store, or view your files on any backend server.
      </p>
      <p>
        <strong>Analytics &amp; Advertising:</strong> We may use Google Analytics 4 to understand aggregate page
        traffic and Google AdSense (or similar ad networks) to keep these tools free. Third-party vendors,
        including Google, use cookies to serve ads based on prior visits to this or other websites. Users may
        opt out of personalized advertising by visiting Google Ads Settings.
      </p>
      <p>
        <strong>Contact:</strong> For privacy questions, email{" "}
        <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-purple-600 underline">
          {SITE_CONFIG.contactEmail}
        </a>.
      </p>
    </div>
  );
}
