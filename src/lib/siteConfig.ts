export const SITE_CONFIG = {
  name: "QuickSevaTool",
  tagline: "Practical Paperwork, Tax & Photo Helpers for India",
  domain: "https://quicksevatool.com",
  contactEmail: "support@quicksevatool.com",
  contactFormEndpoint: "",

  // ── MONETIZATION: Paste your Google AdSense Publisher ID (ca-pub-...) ──────
  // Also update public/ads.txt with your publisher ID when approved.
  adsenseClientId: "ca-pub-3067908821868791",
  // Optional manual ad slot IDs (leave blank to use AdSense Auto Ads only)
  adSlots: {
    homeBottom: "",
    rentReceiptBottom: "",
    taxRegimeBottom: "",
    emiBottom: "",
    sipBottom: "",
    pdfToolsBottom: "",
    imageToPdfBottom: "",
    examPhotoBottom: "",
    socialResizerBottom: "",
  },

  // ── TRAFFIC ANALYTICS & GOOGLE ADS ───────────────────────────────────────
  gtmId: "GTM-5BR78FMQ", // Google Tag Manager / Google Tag Container ID
  gaMeasurementId: "", // e.g. "G-XXXXXXXXXX"
  googleAdsId: "", // e.g. "AW-XXXXXXXXXX"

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
    slug: "/emi-calculator/",
    navLabel: "Loan EMI",
    group: "Tax & Money",
    category: "Loans",
    title: "Home, Car & Personal Loan EMI",
    shortDesc:
      "Check your monthly loan EMI, total interest payable, and principal vs interest ratio in seconds.",
    specs: "Home • Car • Personal Loan • Reducing Balance",
    ctaLabel: "Calculate Loan EMI",
    accent: "teal",
    keywords: ["emi", "home loan", "car loan", "personal loan", "interest", "bank", "tenure"],
  },
  {
    slug: "/sip-calculator/",
    navLabel: "SIP & Lumpsum",
    group: "Tax & Money",
    category: "Investments",
    title: "SIP & Lumpsum Return Calculator",
    shortDesc:
      "Estimate mutual fund wealth gained over 5, 10, or 20 years for monthly SIP or one-time lumpsum investments.",
    specs: "Monthly SIP • Lumpsum • Compounding",
    ctaLabel: "Calculate SIP Returns",
    accent: "emerald",
    keywords: ["sip", "mutual fund", "lumpsum", "elss", "compounding", "investment", "wealth", "return"],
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

export const DIRECT_TOOLS: { slug: string; title: string; specs: string; keywords: string[] }[] = [
  {
    slug: "/hra-calculator/",
    title: "HRA Exemption Calculator (Rule 2A)",
    specs: "Metro 50% vs Non-Metro 40% • Old Tax Regime",
    keywords: ["hra", "metro", "exemption", "rule 2a", "basic salary"],
  },
  {
    slug: "/merge-pdf/",
    title: "Merge PDF Files Online",
    specs: "Combine & Reorder PDFs • Lossless",
    keywords: ["merge", "combine", "join pdf"],
  },
  {
    slug: "/split-pdf/",
    title: "Split PDF & Extract Pages",
    specs: "Extract Custom Page Ranges (1-3, 5)",
    keywords: ["split", "extract", "cut pdf"],
  },
  {
    slug: "/compress-pdf/",
    title: "Compress PDF File Size",
    specs: "Strip Metadata & Shrink PDF Bloat",
    keywords: ["compress", "reduce size", "shrink pdf"],
  },
  {
    slug: "/id-card-pdf/",
    title: "Aadhaar & PAN Front-Back on 1 A4 PDF",
    specs: "2-Up ID Card Layout • Print Ready",
    keywords: ["aadhaar", "pan", "voter id", "id card", "front back", "kyc"],
  },
  {
    slug: "/upsc-photo-resizer/",
    title: "UPSC Photo Resizer (550×550 px)",
    specs: "20 KB to 300 KB JPG • Square",
    keywords: ["upsc", "civil services", "550"],
  },
  {
    slug: "/ssc-photo-resizer/",
    title: "SSC Photo & Signature Resizer",
    specs: "Photo <50 KB • Signature <20 KB",
    keywords: ["ssc", "cgl", "chsl", "signature", "50kb", "20kb"],
  },
  {
    slug: "/passport-photo-resizer/",
    title: "Indian Passport Photo Resizer (35×45 mm)",
    specs: "413×531 px • White Background",
    keywords: ["passport", "visa", "35x45"],
  },
  {
    slug: "/reels-image-resizer/",
    title: "Instagram Reels & Story Resizer (9:16)",
    specs: "1080×1920 px Vertical",
    keywords: ["reels", "story", "instagram", "9:16"],
  },
  {
    slug: "/linkedin-image-resizer/",
    title: "LinkedIn Portrait Post Resizer (4:5)",
    specs: "1080×1350 px Mobile Feed",
    keywords: ["linkedin", "4:5", "portrait"],
  },
  {
    slug: "/youtube-thumbnail-resizer/",
    title: "YouTube Thumbnail Resizer (16:9)",
    specs: "1280×720 px Widescreen",
    keywords: ["youtube", "thumbnail", "16:9"],
  },
  {
    slug: "/pyq/",
    title: "UPSC & State PCS Topic-Wise PYQs",
    specs: "UPSC • UPPCS • BPSC • HCS • WBCS • HPAS",
    keywords: ["pyq", "upsc", "uppcs", "bpsc", "haryana pcs", "wbcs", "hpas", "previous year"],
  },
];
