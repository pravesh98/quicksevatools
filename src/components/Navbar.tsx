"use client";

import Link from "next/link";
import { Wrench } from "lucide-react";
import { SITE_CONFIG, TOOLS } from "@/lib/siteConfig";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-slate-900 text-lg tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-600 text-white">
            <Wrench className="h-4 w-4" />
          </span>
          <span>
            Quick<span className="text-sky-600">Seva</span>Tools
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-5 text-sm font-medium text-slate-600">
          {TOOLS.map((t) => (
            <Link key={t.slug} href={t.slug} className="hover:text-sky-600 transition-colors">
              {t.title.split("&")[0].trim()}
            </Link>
          ))}
        </nav>

        <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-700">
          100% Private • No Upload
        </span>
      </div>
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
            Fast, free, browser-only utilities built for everyday Indian workflows. Your files and
            documents never leave your device.
          </p>
        </div>

        <div className="space-y-2">
          <div className="font-semibold text-slate-900">Tools</div>
          <ul className="space-y-1.5 text-xs">
            {TOOLS.map((t) => (
              <li key={t.slug}>
                <Link href={t.slug} className="hover:text-sky-600">
                  {t.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <div className="font-semibold text-slate-900">Trust &amp; Policies</div>
          <ul className="space-y-1.5 text-xs">
            <li><Link href="/about/" className="hover:text-sky-600">About Us</Link></li>
            <li><Link href="/privacy-policy/" className="hover:text-sky-600">Privacy Policy</Link></li>
            <li><Link href="/terms/" className="hover:text-sky-600">Terms of Use</Link></li>
            <li><Link href="/contact/" className="hover:text-sky-600">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-100 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {SITE_CONFIG.name}. All processing happens locally in your browser.
      </div>
    </footer>
  );
}
