"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ShieldCheck, Wrench } from "lucide-react";
import { SITE_CONFIG, TOOLS } from "@/lib/siteConfig";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2 font-bold text-slate-900 text-lg tracking-tight"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-600 text-white shadow-sm">
            <Wrench className="h-4 w-4" />
          </span>
          <span>
            Quick<span className="text-sky-600">SevaTool</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-5 text-sm font-medium text-slate-600">
          {TOOLS.map((t) => {
            const active = pathname?.startsWith(t.slug.replace(/\/$/, ""));
            return (
              <Link
                key={t.slug}
                href={t.slug}
                className={`transition-colors ${
                  active ? "text-sky-600 font-semibold" : "hover:text-sky-600"
                }`}
              >
                {t.navLabel}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            100% On-Device
          </span>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-lg">
          {TOOLS.map((t) => {
            const active = pathname?.startsWith(t.slug.replace(/\/$/, ""));
            return (
              <Link
                key={t.slug}
                href={t.slug}
                onClick={() => setOpen(false)}
                className={`block rounded-xl px-3.5 py-3 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-sky-50 text-sky-700 border border-sky-200"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <div>{t.title}</div>
                <div className="text-xs font-normal text-slate-500 mt-0.5">{t.shortDesc}</div>
              </Link>
            );
          })}
          <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-4 px-2 text-xs text-slate-500">
            <Link href="/about/" onClick={() => setOpen(false)} className="py-1">About</Link>
            <Link href="/privacy-policy/" onClick={() => setOpen(false)} className="py-1">Privacy</Link>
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
          <div className="font-bold text-slate-900 text-base">{SITE_CONFIG.name}</div>
          <p className="text-xs leading-relaxed text-slate-500">
            Everyday Indian paperwork, tax, exam photo, and creator helpers — built to run
            privately on your own phone or laptop without uploading personal files.
          </p>
        </div>

        <div className="space-y-2">
          <div className="font-semibold text-slate-900">Popular Guides &amp; Helpers</div>
          <ul className="space-y-2 text-xs">
            {TOOLS.map((t) => (
              <li key={t.slug}>
                <Link href={t.slug} className="hover:text-sky-600 py-0.5 inline-block">
                  {t.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <div className="font-semibold text-slate-900">Trust &amp; Policies</div>
          <ul className="space-y-2 text-xs">
            <li><Link href="/about/" className="hover:text-sky-600 py-0.5 inline-block">About Us</Link></li>
            <li><Link href="/privacy-policy/" className="hover:text-sky-600 py-0.5 inline-block">Privacy Policy</Link></li>
            <li><Link href="/terms/" className="hover:text-sky-600 py-0.5 inline-block">Terms of Use</Link></li>
            <li><Link href="/contact/" className="hover:text-sky-600 py-0.5 inline-block">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-100 py-4 text-center text-xs text-slate-400 px-4">
        © {new Date().getFullYear()} {SITE_CONFIG.name}. Everything runs locally in your browser.
      </div>
    </footer>
  );
}
