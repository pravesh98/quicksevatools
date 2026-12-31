"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { VisitorCounter } from "@/components/VisitorCounter";
import { SITE_CONFIG, TOOLS, TOOL_GROUPS, type ToolGroup } from "@/lib/siteConfig";

type NavGroup = ToolGroup | "Exams & PYQs";

const NAV_GROUPS: NavGroup[] = [...TOOL_GROUPS, "Exams & PYQs"];

const EXTRA_LINKS_BY_GROUP: Record<NavGroup, { href: string; label: string }[]> = {
  "Tax & Money": [
    { href: "/rent-receipt-generator/", label: "Rent Receipt Generator" },
    { href: "/hra-calculator/", label: "HRA Exemption Calculator" },
    { href: "/tax-regime-calculator/", label: "Old vs New Tax Regime" },
    { href: "/emi-calculator/", label: "Loan EMI Calculator" },
    { href: "/sip-calculator/", label: "SIP & Lumpsum Calculator" },
  ],
  "PDF & Documents": [
    { href: "/merge-pdf/", label: "Merge PDFs" },
    { href: "/split-pdf/", label: "Split / Extract PDF" },
    { href: "/compress-pdf/", label: "Compress PDF" },
    { href: "/image-to-pdf/", label: "Photos to A4 PDF" },
    { href: "/id-card-pdf/", label: "Aadhaar / ID Front-Back PDF" },
  ],
  "Photos & Social": [
    { href: "/upsc-photo-resizer/", label: "UPSC Photo (550×550)" },
    { href: "/ssc-photo-resizer/", label: "SSC Photo & Signature" },
    { href: "/passport-photo-resizer/", label: "Passport Photo (35×45 mm)" },
    { href: "/reels-image-resizer/", label: "Instagram Reels (9:16)" },
    { href: "/linkedin-image-resizer/", label: "LinkedIn Portrait (4:5)" },
    { href: "/youtube-thumbnail-resizer/", label: "YouTube Thumbnail (16:9)" },
  ],
  "Exams & PYQs": [
    { href: "/pyq/", label: "UPSC & State PCS PYQs" },
    { href: "/civil-services-exams/", label: "Exam Pattern & Syllabus" },
    { href: "/civil-services-exams/compare/", label: "Compare UPSC vs State PCS" },
    { href: "/civil-services-exams/common-syllabus/", label: "Common Syllabus Guide" },
  ],
};

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<NavGroup | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isPyqPortal = pathname?.startsWith("/pyq");
  const isExamDirPortal = pathname?.startsWith("/civil-services-exams");
  const isExamPortal = Boolean(isPyqPortal || isExamDirPortal);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenGroup(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenGroup(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header ref={navRef} className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link
          href={isPyqPortal ? "/pyq/" : isExamDirPortal ? "/civil-services-exams/" : "/"}
          onClick={() => {
            setMobileOpen(false);
            setOpenGroup(null);
          }}
          className="flex items-center gap-2.5 font-extrabold text-slate-900 text-lg tracking-tight shrink-0"
        >
          {isExamPortal ? (
            <>
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-700 text-white text-xs font-black tracking-tighter">
                SE
              </span>
              <span className="flex items-baseline gap-1.5">
                <span>
                  Seva<span className="text-teal-700">ExamBank</span>
                </span>
                <span className="hidden sm:inline text-[11px] font-semibold text-slate-400">
                  by QuickSevaTool
                </span>
              </span>
            </>
          ) : (
            <>
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-700 text-white text-xs font-black tracking-tighter">
                QS
              </span>
              <span>
                Quick<span className="text-purple-700">SevaTool</span>
              </span>
            </>
          )}
        </Link>

        {/* Clean Category Desktop Dropdowns (or focused links on Exam/PYQ portal) */}
        <nav className="hidden lg:flex items-center gap-2 text-sm font-semibold text-slate-700">
          {isExamPortal ? (
            <>
              <Link
                href="/pyq/"
                className={`rounded-lg px-3.5 py-2 transition-colors ${
                  isPyqPortal
                    ? "bg-teal-50 text-teal-800"
                    : "hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                PYQs
              </Link>
              <Link
                href="/civil-services-exams/"
                className={`rounded-lg px-3.5 py-2 transition-colors ${
                  isExamDirPortal
                    ? "bg-teal-50 text-teal-800"
                    : "hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                Exam Patterns
              </Link>
              <Link
                href="/upsc-photo-resizer/"
                className="rounded-lg px-3.5 py-2 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                Photo Resizer
              </Link>
              <Link
                href="/"
                className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
              >
                QuickSevaTool ↗
              </Link>
            </>
          ) : (
            <>
              {NAV_GROUPS.map((group) => {
                const isOpen = openGroup === group;
                const items = EXTRA_LINKS_BY_GROUP[group];
                const hasActive = items.some((i) => pathname?.startsWith(i.href.replace(/\/$/, "")));
                return (
                  <div key={group} className="relative">
                    <button
                      type="button"
                      onClick={() => setOpenGroup(isOpen ? null : group)}
                      className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 transition-colors cursor-pointer ${
                        isOpen || hasActive
                          ? "bg-purple-50 text-purple-700"
                          : "hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      <span>{group}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>

                    {isOpen && (
                      <div className="absolute right-0 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg z-50">
                        {items.map((item) => {
                          const active = pathname === item.href;
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setOpenGroup(null)}
                              className={`block rounded-lg px-3 py-2 text-xs sm:text-sm font-medium transition-colors ${
                                active
                                  ? "bg-purple-50 text-purple-700 font-semibold"
                                  : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                              }`}
                            >
                              {item.label}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}

              <Link
                href="/contact/"
                className={`rounded-lg px-3.5 py-2 transition-colors ${
                  pathname === "/contact/"
                    ? "bg-purple-50 text-purple-700"
                    : "hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                Contact
              </Link>
            </>
          )}
        </nav>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Grouped Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-4 shadow-lg max-h-[80vh] overflow-y-auto">
          {isExamPortal ? (
            <div className="grid gap-1.5">
              <Link
                href="/pyq/"
                onClick={() => setMobileOpen(false)}
                className={`block rounded-xl px-3 py-2.5 text-sm font-semibold ${
                  isPyqPortal ? "bg-teal-50 text-teal-800 border border-teal-200" : "text-slate-700"
                }`}
              >
                PYQs
              </Link>
              <Link
                href="/civil-services-exams/"
                onClick={() => setMobileOpen(false)}
                className={`block rounded-xl px-3 py-2.5 text-sm font-semibold ${
                  isExamDirPortal
                    ? "bg-teal-50 text-teal-800 border border-teal-200"
                    : "text-slate-700"
                }`}
              >
                Exam Patterns &amp; Syllabus
              </Link>
              <Link
                href="/upsc-photo-resizer/"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Photo Resizer (UPSC / Exam)
              </Link>
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-3 py-2.5 text-sm font-bold text-slate-800 bg-slate-50 border border-slate-200"
              >
                QuickSevaTool Home ↗
              </Link>
            </div>
          ) : (
            NAV_GROUPS.map((group) => (
              <div key={group} className="space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2">
                  {group}
                </div>
                <div className="grid gap-1">
                  {EXTRA_LINKS_BY_GROUP[group].map((item) => {
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                          active
                            ? "bg-purple-50 text-purple-800 border border-purple-200"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))
          )}
          <div className="pt-2.5 border-t border-slate-100 flex flex-wrap gap-5 px-2 text-xs font-medium text-slate-500">
            <Link href="/about/" onClick={() => setMobileOpen(false)} className="py-1">About</Link>
            <Link href="/privacy-policy/" onClick={() => setMobileOpen(false)} className="py-1">Privacy</Link>
            <Link href="/terms/" onClick={() => setMobileOpen(false)} className="py-1">Terms</Link>
            <Link href="/contact/" onClick={() => setMobileOpen(false)} className="py-1">Contact</Link>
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
            <li>
              <Link href="/pyq/" className="hover:text-purple-700 py-0.5 inline-block">
                UPSC &amp; State PCS PYQ Papers
              </Link>
            </li>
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
            { href: "/pyq/", label: "PYQ Papers" },
            { href: "/pyq/upsc/", label: "UPSC CSE PYQs" },
            { href: "/pyq/uppcs/", label: "UPPCS PYQs" },
            { href: "/pyq/bpsc/", label: "BPSC PYQs" },
            { href: "/pyq/hcs/", label: "Haryana PCS PYQs" },
            { href: "/pyq/wbcs/", label: "WBCS PYQs" },
            { href: "/pyq/hpas/", label: "HPAS PYQs" },
          ].map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-purple-700 py-0.5">
              {l.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="border-t border-slate-100 py-4 px-4">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <span>© {new Date().getFullYear()} {SITE_CONFIG.name}. Made with ❤️ in India.</span>
          <VisitorCounter />
        </div>
      </div>
    </footer>
  );
}
