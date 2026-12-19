import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "About Us",
  description: `About ${SITE_CONFIG.name} — free, privacy-first browser utilities for India.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 space-y-4 text-sm text-slate-700 leading-relaxed">
      <h1 className="text-3xl font-extrabold text-slate-900">About {SITE_CONFIG.name}</h1>
      <p>
        {SITE_CONFIG.name} builds fast, free, browser-only utilities for everyday Indian workflows—from
        HRA rent receipts and PDF merging to exam photo resizing and social media formatting.
      </p>
      <p>
        Unlike traditional online converters, all file processing runs locally inside your browser using
        modern HTML5 Canvas and WebAssembly/JavaScript libraries. Your documents never touch an external server.
      </p>
    </div>
  );
}
