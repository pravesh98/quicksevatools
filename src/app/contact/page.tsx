import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/siteConfig";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Send feedback, feature requests, or support questions to ${SITE_CONFIG.name}.`,
  alternates: {
    canonical: `${SITE_CONFIG.domain}/contact/`,
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12 space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">Contact Us</h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Have a suggestion for a new Indian paperwork helper, spotted a bug, or want to share
          feedback? Send us a quick message using the form below.
        </p>
      </header>

      <ContactForm />
    </div>
  );
}
