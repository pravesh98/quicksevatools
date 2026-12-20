"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG, TOOLS } from "@/lib/siteConfig";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5 font-extrabold text-slate-900 text-lg tracking-tight shrink-0"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-700 text-white text-xs font-black tracking-tighter">
            QS
          </span>
          <span>
            Quick<span className="text-purple-700">SevaTool</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-5 text-[13px] font-semibold text-slate-600">
          {TOOLS.map((t) => {
            const active = pathname?.startsWith(t.slug.replace(/\/$/, ""));
            return (
              <Link
                key={t.slug}
                href={t.slug}
                className={`transition-colors whitespace-nowrap ${
                  active ? "text-purple-700" : "hover:text-slate-900"
                }`}
              >
                {t.navLabel}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {open && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1.5 shadow-lg">
          {TOOLS.map((t) => {
            const active = pathname?.startsWith(t.slug.replace(/\/$/, ""));
            return (
              <Link
                key={t.slug}
                href={t.slug}
                onClick={() => setOpen(false)}
                className={`block rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-purple-50 text-purple-800 border border-purple-200"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>{t.title}</span>
                  <span className="text-[11px] font-medium text-slate-400">{t.category}</span>
                </div>
              </Link>
            );
          })}
          <div className="pt-2.5 mt-2 border-t border-slate-100 flex flex-wrap gap-5 px-2 text-xs font-medium text-slate-500">
            <Link href="/about/" onClick={() => setOpen(false)} className="py-1">About</Link>
            <Link href="/privacy-policy/" onClick={() => setOpen(false)} className="py-1">Privacy</Link>
            <Link href="/terms/" onClick={() => setOpen(false)} className="py-1">Terms</Link>
            <Link href="/contact/" onClick={() => setOpen(false)} className="py-1">Contact</Link>
          </div>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-8 md:grid-cols-3 text-sm text-slate-600">
        <div className="space-y-2">
          <div className="font-extrabold text-slate-900 text-base">{SITE_CONFIG.name}</div>
          <p className="text-xs leading-relaxed text-slate-500">
            Practical tax calculators, rent receipts, PDF utilities, and government exam photo
            helpers built for everyday Indian needs.
          </p>
        </div>

        <div className="space-y-2">
          <div className="font-semibold text-slate-900">Helpers &amp; Calculators</div>
          <ul className="space-y-1.5 text-xs">
            {TOOLS.map((t) => (
              <li key={t.slug}>
                <Link href={t.slug} className="hover:text-purple-700 py-0.5 inline-block">
                  {t.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <div className="font-semibold text-slate-900">About &amp; Policies</div>
          <ul className="space-y-1.5 text-xs">
            <li><Link href="/about/" className="hover:text-purple-700 py-0.5 inline-block">About Us</Link></li>
            <li><Link href="/privacy-policy/" className="hover:text-purple-700 py-0.5 inline-block">Privacy Policy</Link></li>
            <li><Link href="/terms/" className="hover:text-purple-700 py-0.5 inline-block">Terms of Use</Link></li>
            <li><Link href="/contact/" className="hover:text-purple-700 py-0.5 inline-block">Contact Us</Link></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-6 pt-2 border-t border-slate-100">
        <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
          Quick Links
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-500">
          {[
            { href: "/hra-calculator/", label: "HRA Calculator" },
            { href: "/emi-calculator/", label: "Loan EMI Calculator" },
            { href: "/sip-calculator/", label: "SIP Calculator" },
            { href: "/merge-pdf/", label: "Merge PDF" },
            { href: "/split-pdf/", label: "Split PDF" },
            { href: "/compress-pdf/", label: "Compress PDF" },
            { href: "/id-card-pdf/", label: "Aadhaar / ID to PDF" },
            { href: "/upsc-photo-resizer/", label: "UPSC Photo Resizer" },
            { href: "/ssc-photo-resizer/", label: "SSC Photo & Signature" },
            { href: "/passport-photo-resizer/", label: "Passport Photo" },
            { href: "/reels-image-resizer/", label: "Reels 9:16" },
            { href: "/linkedin-image-resizer/", label: "LinkedIn 4:5" },
            { href: "/youtube-thumbnail-resizer/", label: "YouTube Thumbnail" },
          ].map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-purple-700 py-0.5">
              {l.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="border-t border-slate-100 py-4 text-center text-xs text-slate-400 px-4">
        © {new Date().getFullYear()} {SITE_CONFIG.name}. Made with ❤️ in India.
      </div>
    </footer>
  );
}
