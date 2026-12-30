import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ToolGuideSection } from "@/components/ToolGuideSection";
import { PyqExamFoldersGrid } from "@/components/PyqFolderViews";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "UPSC, UPPCS, BPSC, Haryana, WBCS & HPAS Topic-Wise PYQs (Free Printable PDF)",
  description:
    "Practice topic-wise Previous Year Questions (PYQs) for UPSC CSE, UPPCS, BPSC, Haryana PCS (HCS), WBCS, and HPAS Prelims with official answer keys and A4 Print / Save as PDF.",
  keywords: [
    "upsc topic wise pyq",
    "uppcs previous year question paper topic wise",
    "bpsc pyq prelims",
    "haryana pcs hcs pyq",
    "wbcs previous year question",
    "hpas himachal pcs pyq",
    "printable upsc pyq pdf",
  ],
  alternates: { canonical: `${SITE_CONFIG.domain}/pyq/` },
  openGraph: {
    title: "UPSC, UPPCS, BPSC, Haryana, WBCS & HPAS Topic-Wise PYQs (Free Printable PDF)",
    description:
      "Practice topic-wise Previous Year Questions (PYQs) for UPSC CSE, UPPCS, BPSC, Haryana PCS (HCS), WBCS, and HPAS Prelims with official answer keys and A4 Print / Save as PDF.",
    url: `${SITE_CONFIG.domain}/pyq/`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UPSC & State PCS Topic-Wise PYQs (Free Printable PDF)",
    description:
      "Practice UPSC CSE, UPPCS, BPSC, HCS, WBCS & HPAS Prelims PYQs topic-wise or save clean A4 PDFs.",
  },
};

export default function PyqHubPage() {
  return (
    <div className="mx-auto max-w-5xl px-3 sm:px-4 py-3 sm:py-6 space-y-4 sm:space-y-6">
      <SeoJsonLd
        name="UPSC & State PCS Topic-Wise PYQ Bank"
        description="Topic-wise Previous Year Questions for UPSC CSE, UPPCS, BPSC, Haryana PCS, WBCS, and HPAS with printable A4 PDF mode."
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
              heading: "Practice vs Revision Print Modes",
              text: "Pick 'Practice (Questions Only)' to print a clean mock sheet without answers, or 'Revision (With Answers)' to save solved notes as A4 PDF.",
            },
            {
              heading: "Updated After Official Exam Cycles",
              text: "Questions are tagged by exam, year, paper, and subject so newly conducted UPSC, UPPCS, BPSC, HCS, WBCS, and HPAS papers slot cleanly into each topic.",
            },
          ]}
          faqs={[
            {
              q: "How do I save these PYQs as a PDF on phone or laptop?",
              a: "Filter by your Exam and Topic, choose Practice or Revision mode, click 'Print / Save A4 PDF', and select 'Save as PDF' as the destination.",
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
