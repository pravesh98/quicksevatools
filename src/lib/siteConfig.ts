export const SITE_CONFIG = {
  name: "QuickSevaTool",
  tagline: "Practical Paperwork, Tax & Photo Helpers for India",
  domain: "https://quicksevatool.com",
  contactEmail: "support@quicksevatool.com",
  contactFormEndpoint: "",

  // ── MONETIZATION: Paste your Google AdSense Publisher ID (ca-pub-...) ──────
  // Also update public/ads.txt with your publisher ID when approved.
  adsenseClientId: "", // e.g. "ca-pub-1234567890123456"

  // ── TRAFFIC ANALYTICS: Paste your Google Analytics 4 Measurement ID ────────
  gaMeasurementId: "", // e.g. "G-XXXXXXXXXX"

  // Optional zero-cookie analytics (GoatCounter) - e.g. "quicksevatool"
  goatCounterCode: "",

  // Optional Google Search Console HTML verification token
  googleSiteVerification: "",
};

export interface ToolItem {
  slug: string;
  navLabel: string;
  category: string;
  title: string;
  shortDesc: string;
  specs: string;
  ctaLabel: string;
  accent: "teal" | "emerald" | "amber" | "indigo" | "rose" | "sky";
}

export const TOOLS: ToolItem[] = [
  {
    slug: "/rent-receipt-generator/",
    navLabel: "Rent Receipt & HRA",
    category: "Tax & HR",
    title: "Rent Receipt & HRA Exemption",
    shortDesc:
      "Generate monthly or quarterly rent receipts for HR proof and check your exact Section 10(13A) HRA tax exemption.",
    specs: "A4 PDF • Amount in Words • PAN & Stamp Rules",
    ctaLabel: "Create Rent Receipts",
    accent: "teal",
  },
  {
    slug: "/tax-regime-calculator/",
    navLabel: "Old vs New Tax",
    category: "Income Tax",
    title: "Old vs New Tax Regime Calculator",
    shortDesc:
      "Compare your exact income tax under the New Regime and Old Regime with Standard Deduction, HRA, 80C, and 80D.",
    specs: "FY 2025-26 / 2026-27 • 4% Cess • Slab Breakdown",
    ctaLabel: "Compare Tax Regimes",
    accent: "rose",
  },
  {
    slug: "/pdf-tools/",
    navLabel: "PDF Merge & Split",
    category: "Documents",
    title: "Merge, Split & Compress PDFs",
    shortDesc:
      "Combine bank statements or salary slips, extract specific pages, or trim bloated PDFs before uploading to portals.",
    specs: "Up to 25 MB/file • Reorder Pages • Lossless",
    ctaLabel: "Edit PDF Files",
    accent: "emerald",
  },
  {
    slug: "/image-to-pdf/",
    navLabel: "Image & ID to PDF",
    category: "KYC & Print",
    title: "Photos & ID Cards to A4 PDF",
    shortDesc:
      "Turn JPG/PNG photos into a clean PDF, or place Front & Back of an ID card onto a single A4 sheet.",
    specs: "1-per-Page or 2-Up ID Layout • Crisp A4",
    ctaLabel: "Convert Images to PDF",
    accent: "sky",
  },
  {
    slug: "/exam-photo-resizer/",
    navLabel: "Exam Photo KB",
    category: "Govt Forms",
    title: "UPSC, SSC & Passport Photo Prep",
    shortDesc:
      "Resize your photo or signature to official pixel dimensions and exact KB limits for Indian government applications.",
    specs: "UPSC 550px • SSC <50KB • Signature <20KB",
    ctaLabel: "Resize Exam Photo",
    accent: "amber",
  },
  {
    slug: "/social-resizer/",
    navLabel: "Reels & LinkedIn",
    category: "Creators",
    title: "Reels, LinkedIn & YouTube Sizing",
    shortDesc:
      "Crop and export crisp images for 9:16 Instagram Reels, 4:5 LinkedIn posts, 1:1 carousels, or 16:9 YouTube thumbnails.",
    specs: "1080×1920 • 1080×1350 • 1280×720",
    ctaLabel: "Format Social Image",
    accent: "indigo",
  },
];
