export const SITE_CONFIG = {
  name: "QuickSevaTool",
  tagline: "Practical Paperwork, Tax & Photo Helpers for India",
  domain: "https://quicksevatool.com",
  contactEmail: "support@quicksevatool.com",
  contactFormEndpoint: "",

  // ── MONETIZATION: Paste your Google AdSense Publisher ID (ca-pub-...) ──────
  // Also update public/ads.txt with your publisher ID when approved.
  adsenseClientId: "", // e.g. "ca-pub-1234567890123456"
  // Optional manual ad slot IDs (leave blank to use AdSense Auto Ads only)
  adSlots: {
    homeBottom: "",
    rentReceiptBottom: "",
    taxRegimeBottom: "",
    pdfToolsBottom: "",
    imageToPdfBottom: "",
    examPhotoBottom: "",
    socialResizerBottom: "",
  },

  // ── TRAFFIC ANALYTICS: Paste your Google Analytics 4 Measurement ID ────────
  gaMeasurementId: "", // e.g. "G-XXXXXXXXXX"

  // Optional zero-cookie analytics (GoatCounter) - e.g. "quicksevatool"
  goatCounterCode: "",

  // Optional Google Search Console HTML verification token
  googleSiteVerification: "",
};

export type ToolGroup = "Tax & Money" | "PDF & Documents" | "Photos & Social";

export interface ToolItem {
  slug: string;
  navLabel: string;
  group: ToolGroup;
  category: string;
  title: string;
  shortDesc: string;
  specs: string;
  ctaLabel: string;
  accent: "teal" | "emerald" | "amber" | "indigo" | "rose" | "sky";
  keywords: string[];
}

export const TOOL_GROUPS: ToolGroup[] = ["Tax & Money", "PDF & Documents", "Photos & Social"];

export const TOOLS: ToolItem[] = [
  {
    slug: "/rent-receipt-generator/",
    navLabel: "Rent Receipt & HRA",
    group: "Tax & Money",
    category: "Tax & HR",
    title: "Rent Receipt & HRA Exemption",
    shortDesc:
      "Generate monthly or quarterly rent receipts for HR proof and check your exact Section 10(13A) HRA tax exemption.",
    specs: "A4 PDF • Amount in Words • PAN & Stamp Rules",
    ctaLabel: "Create Rent Receipts",
    accent: "teal",
    keywords: ["rent", "receipt", "hra", "landlord", "pan", "revenue stamp", "hr", "salary"],
  },
  {
    slug: "/tax-regime-calculator/",
    navLabel: "Old vs New Tax",
    group: "Tax & Money",
    category: "Income Tax",
    title: "Old vs New Tax Regime Calculator",
    shortDesc:
      "Compare your exact income tax under the New Regime and Old Regime with Standard Deduction, HRA, 80C, and 80D.",
    specs: "FY 2025-26 / 2026-27 • 4% Cess • Slab Breakdown",
    ctaLabel: "Compare Tax Regimes",
    accent: "rose",
    keywords: ["tax", "income tax", "old regime", "new regime", "80c", "80d", "nps", "salary", "in hand"],
  },
  {
    slug: "/pdf-tools/",
    navLabel: "PDF Merge & Split",
    group: "PDF & Documents",
    category: "Documents",
    title: "Merge, Split & Compress PDFs",
    shortDesc:
      "Combine bank statements or salary slips, extract specific pages, or trim bloated PDFs before uploading to portals.",
    specs: "Up to 25 MB/file • Reorder Pages • Lossless",
    ctaLabel: "Edit PDF Files",
    accent: "emerald",
    keywords: ["pdf", "merge", "combine", "split", "extract", "compress", "bank statement", "salary slip"],
  },
  {
    slug: "/image-to-pdf/",
    navLabel: "Image & ID to PDF",
    group: "PDF & Documents",
    category: "KYC & Print",
    title: "Photos & ID Cards to A4 PDF",
    shortDesc:
      "Turn JPG/PNG photos into a clean PDF, or place Front & Back of an ID card onto a single A4 sheet.",
    specs: "1-per-Page or 2-Up ID Layout • Crisp A4",
    ctaLabel: "Convert Images to PDF",
    accent: "sky",
    keywords: ["image to pdf", "jpg to pdf", "aadhaar", "pan", "voter id", "kyc", "front back", "a4"],
  },
  {
    slug: "/exam-photo-resizer/",
    navLabel: "Exam Photo KB",
    group: "Photos & Social",
    category: "Govt Forms",
    title: "UPSC, SSC & Passport Photo Prep",
    shortDesc:
      "Resize your photo or signature to official pixel dimensions and exact KB limits for Indian government applications.",
    specs: "UPSC 550px • SSC <50KB • Signature <20KB",
    ctaLabel: "Resize Exam Photo",
    accent: "amber",
    keywords: ["upsc", "ssc", "passport", "pan", "signature", "kb", "resize", "compress photo", "neet", "jee"],
  },
  {
    slug: "/social-resizer/",
    navLabel: "Reels & LinkedIn",
    group: "Photos & Social",
    category: "Creators",
    title: "Reels, LinkedIn & YouTube Sizing",
    shortDesc:
      "Crop and export crisp images for 9:16 Instagram Reels, 4:5 LinkedIn posts, 1:1 carousels, or 16:9 YouTube thumbnails.",
    specs: "1080×1920 • 1080×1350 • 1280×720",
    ctaLabel: "Format Social Image",
    accent: "indigo",
    keywords: ["instagram", "reels", "linkedin", "youtube", "thumbnail", "crop", "aspect ratio", "4:5", "9:16"],
  },
];
