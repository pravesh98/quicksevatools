export const SITE_CONFIG = {
  name: "QuickSevaTool",
  tagline: "Everyday Indian Paperwork, Tax & Photo Helpers — Free & Private",
  // When you connect your custom domain (e.g. https://quicksevatool.in), update this URL:
  domain: "https://pravesh98.github.io/quicksevatools",
  contactEmail: "reply@propernivas.in",

  // ── MONETIZATION: Paste your Google AdSense Publisher ID (ca-pub-...) ──────
  // Also update public/ads.txt with your publisher ID when approved.
  adsenseClientId: "", // e.g. "ca-pub-1234567890123456"

  // ── TRAFFIC ANALYTICS: Paste your Google Analytics 4 Measurement ID ────────
  gaMeasurementId: "", // e.g. "G-XXXXXXXXXX"

  // Optional zero-cookie analytics (GoatCounter) - e.g. "quicksevatools"
  goatCounterCode: "",
};

export const TOOLS = [
  {
    slug: "/rent-receipt-generator/",
    navLabel: "Rent Receipt & HRA",
    title: "Rent Receipt & HRA Tax Exemption",
    shortDesc:
      "Create monthly or quarterly rent receipts for HR submission and check your exact HRA tax saving under Indian Income Tax rules.",
    ctaLabel: "Create Rent Receipts & Check HRA",
    badge: "Salaried • India",
    color: "sky",
  },
  {
    slug: "/pdf-tools/",
    navLabel: "Merge & Split PDF",
    title: "Combine or Split Personal PDFs",
    shortDesc:
      "Merge bank statements, rent agreements, or ID proofs—or extract selected pages—without uploading sensitive files anywhere.",
    ctaLabel: "Combine or Split PDFs",
    badge: "Zero Upload",
    color: "emerald",
  },
  {
    slug: "/exam-photo-resizer/",
    navLabel: "Exam & Passport Photo",
    title: "UPSC, SSC & Passport Photo Prep",
    shortDesc:
      "Resize your photo or signature to official dimensions and exact KB limits for Indian government exams, Passport, and PAN forms.",
    ctaLabel: "Prepare Exam or Passport Photo",
    badge: "Exact KB",
    color: "amber",
  },
  {
    slug: "/social-resizer/",
    navLabel: "Reels & LinkedIn Crop",
    title: "Reels, LinkedIn & YouTube Sizing",
    shortDesc:
      "Frame photos cleanly for 9:16 Instagram Reels, 4:5 LinkedIn posts, 1:1 carousels, or 16:9 YouTube thumbnails in seconds.",
    ctaLabel: "Format Social Images",
    badge: "Creators",
    color: "indigo",
  },
];
