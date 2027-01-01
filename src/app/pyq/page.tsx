import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ToolGuideSection } from "@/components/ToolGuideSection";
import { PyqExamFoldersGrid } from "@/components/PyqFolderViews";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title:
    "UPSC, IAS / CSE Prelims & Mains PYQs + State PCS (UPPCS, BPSC, HCS, WBCS, HPAS) — Printable PDF",
  description:
    "Practice UPSC Prelims & Mains PYQs (IAS / CSE Pre GS Paper-I, CSAT Paper-II, GS 1-4, Essay) and State PCS papers (UPPCS / UPPSC, 70th & 71st BPSC, HPSC HCS, WBCS, HPAS) with official answer keys and printable PDF.",
  keywords: [
    "upsc prelims pyq",
    "prelims upsc pyq",
    "ias prelims 2026",
    "cse prelims 2026",
    "upsc prelims 2026",
    "upsc pyq 2026",
    "upsc csat previous year question paper",
    "upsc mains previous year question paper",
    "uppcs previous year question paper",
    "uppsc pcs prelims pyq",
    "71st bpsc prelims 2025",
    "70th bpsc prelims 2024",
    "bpsc pyq prelims",
    "haryana pcs hcs hpsc pyq",
    "wbcs wbpsc previous year question",
    "hpas hppsc himachal pcs pyq",
    "printable upsc pyq pdf",
  ],
  alternates: { canonical: `${SITE_CONFIG.domain}/pyq/` },
  openGraph: {
    title: "UPSC (IAS / CSE) & State PCS PYQs — Prelims, CSAT & Mains (Printable PDF)",
    description:
      "Practice UPSC IAS/CSE Prelims, CSAT & Mains PYQs plus UPPCS, BPSC, HPSC HCS, WBCS, and HPAS papers with official answer keys and printable question paper PDF.",
    url: `${SITE_CONFIG.domain}/pyq/`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UPSC (IAS / CSE) & State PCS PYQs — Prelims & Mains PDF",
    description:
      "Practice UPSC IAS/CSE, UPPCS, BPSC, HCS, WBCS & HPAS Prelims & Mains PYQs or save printable PDFs.",
  },
};

export default function PyqHubPage() {
  return (
    <div className="mx-auto max-w-5xl px-3 sm:px-4 py-3 sm:py-6 space-y-4 sm:space-y-6">
      <SeoJsonLd
        name="UPSC & State PCS Topic-Wise PYQ Bank"
        description="Topic-wise Previous Year Questions for UPSC CSE, UPPCS, BPSC, Haryana PCS, WBCS, and HPAS with printable PDF mode."
        path="/pyq/"
        category="EducationalApplication"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "PYQ Papers", path: "/pyq/" },
        ]}
      />
      <PyqExamFoldersGrid />
      <div className="no-print">
        <AdSlot slotId={SITE_CONFIG.adSlots.examPhotoBottom} format="horizontal" />
      </div>
      <div className="no-print">
        <ToolGuideSection
          title="How to Use & Print Topic-Wise Civil Services PYQs"
          intro="Segregated across Polity, History, Geography, Economy, Environment, Science & State Special for UPSC and 5 major State PCS exams."
          points={[
            {
              heading: "All Civil Services Exams & Synonyms Covered",
              text: "Browse UPSC CSE / IAS Prelims & CSAT, UPPCS / UPPSC PCS, 71st / 70th / 69th BPSC Bihar PCS, Haryana PCS (HPSC HCS), WBCS (WBPSC), and HPAS (HPPSC Himachal PCS) Prelims & Mains papers.",
            },
            {
              heading: "Practice vs Revision Print Modes",
              text: "Pick 'Practice (Questions Only)' to print a clean mock sheet without answers, or 'Revision (With Answers)' to save solved notes as PDF.",
            },
            {
              heading: "Updated After Official Exam Cycles",
              text: "Questions are tagged by exam, year, paper, and subject so newly conducted UPSC, UPPCS, BPSC, HCS, WBCS, and HPAS papers slot cleanly into each topic.",
            },
          ]}
          faqs={[
            {
              q: "How do I save these PYQs as a PDF on phone or laptop?",
              a: "Filter by your Exam and Topic, choose Practice or Revision mode, click 'Print Paper / Save PDF', and select 'Save as PDF' as the destination.",
            },
            {
              q: "Which State PCS exams are covered?",
              a: "UPSC CSE, UPPCS (Uttar Pradesh), BPSC (Bihar), Haryana PCS (HCS), WBCS (West Bengal), and HPAS (Himachal Pradesh).",
            },
          ]}
        />
      </div>
    </div>
  );
}
