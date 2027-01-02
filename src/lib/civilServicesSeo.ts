import type { Metadata } from "next";
import type { CivilServiceExam } from "@/data/civilServicesExams";
import {
  computePrelimsTotalMarks,
  computeMainsMeritMarks,
  computeFinalMeritMarks,
} from "@/data/civilServicesExams";
import {
  PYQ_QUESTIONS,
  MAINS_QUESTIONS,
  mainsPaperToSlug,
  type ExamId,
  type MainsPaperType,
} from "@/data/pyqData";
import { SITE_CONFIG } from "@/lib/siteConfig";

export type PyqStageSlug = "prelims" | "mains";

export const EXAM_SLUG_TO_PYQ_ID: Record<string, ExamId | null> = {
  upsc: "upsc",
  uppsc: "uppcs",
  hpsc: "hcs",
  bpsc: "bpsc",
  jpsc: "jpsc",
  wbcs: "wbcs",
  rpsc: "rpsc",
};

export interface PyqPaperEntry {
  paperSlug: string;
  paperName: string;
  questionCount: number;
}

export function getPyqExamId(examSlug: string): ExamId | null {
  return EXAM_SLUG_TO_PYQ_ID[examSlug] ?? null;
}

export function getExamStageYearPapers(
  examSlug: string,
  stage: PyqStageSlug,
  year: number
): PyqPaperEntry[] {
  const pyqId = getPyqExamId(examSlug);
  if (!pyqId) return [];

  if (stage === "prelims") {
    const yearQs = PYQ_QUESTIONS.filter((q) => q.examId === pyqId && q.year === year);
    const csatQs = yearQs.filter((q) => q.paper.toLowerCase().includes("csat"));
    const gs2JpscQs = yearQs.filter(
      (q) =>
        !q.paper.toLowerCase().includes("csat") && q.paper.toLowerCase().includes("paper-ii")
    );
    const gs1Qs = yearQs.filter(
      (q) =>
        !q.paper.toLowerCase().includes("csat") && !q.paper.toLowerCase().includes("paper-ii")
    );

    const out: PyqPaperEntry[] = [];
    if (gs1Qs.length >= 5) {
      out.push({
        paperSlug: "gs-1",
        paperName: "General Studies Paper I",
        questionCount: gs1Qs.length,
      });
    }
    if (csatQs.length >= 5) {
      out.push({
        paperSlug: "csat",
        paperName: "CSAT (Paper II)",
        questionCount: csatQs.length,
      });
    }
    if (gs2JpscQs.length >= 5) {
      out.push({
        paperSlug: "gs-2",
        paperName: "General Studies Paper II (State Special)",
        questionCount: gs2JpscQs.length,
      });
    }
    return out;
  }

  const yearMains = MAINS_QUESTIONS.filter((q) => q.examId === pyqId && q.year === year);
  const byPaper = new Map<MainsPaperType, number>();
  for (const q of yearMains) {
    byPaper.set(q.paper, (byPaper.get(q.paper) ?? 0) + 1);
  }
  const order = ["gs-1", "gs-2", "gs-3", "gs-4", "gs-5", "gs-6", "essay"];
  return Array.from(byPaper.entries())
    .filter(([, count]) => count >= 5)
    .map(([paperName, count]) => ({
      paperSlug: mainsPaperToSlug(paperName),
      paperName,
      questionCount: count,
    }))
    .sort((a, b) => order.indexOf(a.paperSlug) - order.indexOf(b.paperSlug));
}

export function getExamStagePyqYears(examSlug: string, stage: PyqStageSlug): number[] {
  const pyqId = getPyqExamId(examSlug);
  if (!pyqId) return [];

  const candidateYears =
    stage === "prelims"
      ? Array.from(
          new Set(PYQ_QUESTIONS.filter((q) => q.examId === pyqId).map((q) => q.year))
        )
      : Array.from(
          new Set(MAINS_QUESTIONS.filter((q) => q.examId === pyqId).map((q) => q.year))
        );

  return candidateYears
    .filter((yr) => getExamStageYearPapers(examSlug, stage, yr).length > 0)
    .sort((a, b) => b - a);
}

export function getExamPyqStages(examSlug: string): PyqStageSlug[] {
  const stages: PyqStageSlug[] = [];
  if (getExamStagePyqYears(examSlug, "prelims").length > 0) stages.push("prelims");
  if (getExamStagePyqYears(examSlug, "mains").length > 0) stages.push("mains");
  return stages;
}

const EXAM_H1_MAP: Record<string, string> = {
  upsc: "UPSC Civil Services Examination",
  uppsc: "UPPSC Uttar Pradesh PCS Examination",
  hpsc: "HPSC Haryana Civil Services Exam",
  bpsc: "BPSC Bihar Combined Competitive Examination",
  jpsc: "JPSC Jharkhand Civil Services Examination",
  rpsc: "RPSC Rajasthan RAS Examination",
  wbcs: "West Bengal Civil Service Examination (WBCS)",
};

export function getExamH1(exam: CivilServiceExam): string {
  return EXAM_H1_MAP[exam.slug] ?? `${exam.shortName} ${exam.fullName}`;
}

function buildMeta(
  title: string,
  description: string,
  path: string,
  keywords: string[]
): Metadata {
  const url = `${SITE_CONFIG.domain}${path}`;
  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: SITE_CONFIG.name,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function generateExamMetadata(exam: CivilServiceExam): Metadata {
  const titleMap: Record<string, string> = {
    upsc: "UPSC CSE Exam Pattern, Syllabus & PYQ | QuickSevaTool",
    uppsc: "UPPSC UPPCS Exam Pattern, Syllabus & PYQ | QuickSevaTool",
    hpsc: "HPSC HCS Exam Pattern, Syllabus & PYQ | QuickSevaTool",
    bpsc: "BPSC Exam Pattern, Syllabus & PYQ | QuickSevaTool",
    jpsc: "JPSC Jharkhand PCS Exam Pattern, Syllabus & PYQ | QuickSevaTool",
    rpsc: "RPSC RAS Exam Pattern, Syllabus & PYQ | QuickSevaTool",
    wbcs: "WBCS Exam Pattern, Syllabus & PYQ | QuickSevaTool",
  };
  const title =
    titleMap[exam.slug] ?? `${exam.shortName} Exam Pattern, Syllabus & PYQ | QuickSevaTool`;
  const description = `Explore the ${exam.shortName} (${exam.aliases
    .slice(0, 3)
    .join(
      ", "
    )}) exam pattern, syllabus, prelims, mains, interview, paper structure and previous year question papers.`;
  return buildMeta(title, description, `/civil-services-exams/${exam.slug}/`, [
    ...exam.seoMetadata.keywords,
    ...exam.aliases,
  ]);
}

export function generateSyllabusMetadata(exam: CivilServiceExam): Metadata {
  const title = `${exam.shortName} Syllabus – Prelims, Mains & Interview | QuickSevaTool`;
  const description = `Explore the ${exam.shortName} (${exam.fullName}) syllabus for prelims and mains, including subjects, optional rules, and examination stages.`;
  return buildMeta(title, description, `/civil-services-exams/${exam.slug}/syllabus/`, [
    `${exam.shortName} syllabus`,
    ...exam.aliases.map((a) => `${a} syllabus`),
  ]);
}

export function generateExamPatternMetadata(exam: CivilServiceExam): Metadata {
  const title = `${exam.shortName} Exam Pattern, Papers & Marks | QuickSevaTool`;
  const description = `Explore the ${exam.shortName} exam pattern: Prelims (${computePrelimsTotalMarks(
    exam
  )} marks), Mains (${computeMainsMeritMarks(
    exam
  )} merit marks), ${exam.interviewName} (${exam.interviewMarks} marks), and final merit (${computeFinalMeritMarks(
    exam
  )} marks).`;
  return buildMeta(title, description, `/civil-services-exams/${exam.slug}/exam-pattern/`, [
    `${exam.shortName} exam pattern`,
    `${exam.shortName} marks distribution`,
    ...exam.aliases.map((a) => `${a} exam pattern`),
  ]);
}

export function generateStageMetadata(
  exam: CivilServiceExam,
  stage: "prelims" | "mains" | "interview"
): Metadata {
  const stageLabel =
    stage === "prelims" ? "Prelims" : stage === "mains" ? "Mains" : exam.interviewName;
  const title = `${exam.shortName} ${stageLabel} Exam Pattern & Marks | QuickSevaTool`;
  const description = `Detailed ${stageLabel.toLowerCase()} exam pattern, paper-wise marks, qualifying criteria, and syllabus for ${exam.fullName} (${exam.aliases
    .slice(0, 3)
    .join(", ")}).`;
  return buildMeta(title, description, `/civil-services-exams/${exam.slug}/${stage}/`, [
    `${exam.shortName} ${stage}`,
    `${exam.shortName} ${stage} syllabus`,
    `${exam.shortName} ${stage} marks`,
  ]);
}

export function generatePyqMetadata(exam: CivilServiceExam): Metadata {
  const stages = getExamPyqStages(exam.slug);
  const title = `${exam.shortName} Previous Year Question Papers (PYQ) | QuickSevaTool`;
  const description = `Explore ${exam.shortName} (${exam.fullName}) previous year question papers for ${stages.join(
    " and "
  )}, organized by stage, year, and paper.`;
  return buildMeta(title, description, `/civil-services-exams/${exam.slug}/pyq/`, [
    `${exam.shortName} PYQ`,
    `${exam.shortName} previous year question papers`,
    ...exam.aliases.map((a) => `${a} PYQ`),
  ]);
}

export function generateStagePyqMetadata(
  exam: CivilServiceExam,
  stage: PyqStageSlug
): Metadata {
  const stageLabel = stage === "prelims" ? "Prelims" : "Mains";
  const years = getExamStagePyqYears(exam.slug, stage);
  const title = `${exam.shortName} ${stageLabel} PYQ – Previous Year Question Papers | QuickSevaTool`;
  const description = `Browse ${exam.shortName} ${stageLabel.toLowerCase()} previous year question papers (${years[years.length - 1]}–${years[0]}), organized year-wise and paper-wise.`;
  return buildMeta(
    title,
    description,
    `/civil-services-exams/${exam.slug}/pyq/${stage}/`,
    [`${exam.shortName} ${stage} PYQ`, `${exam.shortName} ${stage} question paper`]
  );
}

export function generateYearPyqMetadata(
  exam: CivilServiceExam,
  stage: PyqStageSlug,
  year: number
): Metadata {
  const stageLabel = stage === "prelims" ? "Prelims" : "Mains";
  const papers = getExamStageYearPapers(exam.slug, stage, year);
  const title = `${exam.shortName} ${stageLabel} ${year} Question Papers (PYQ) | QuickSevaTool`;
  const description = `Explore ${exam.shortName} ${stageLabel} ${year} question papers (${papers
    .map((p) => p.paperName)
    .join(", ")}), organized by paper.`;
  return buildMeta(
    title,
    description,
    `/civil-services-exams/${exam.slug}/pyq/${stage}/${year}/`,
    [`${exam.shortName} ${stage} ${year} PYQ`, `${exam.shortName} ${year} question paper`]
  );
}

export function generatePaperPyqMetadata(
  exam: CivilServiceExam,
  stage: PyqStageSlug,
  year: number,
  paperName: string,
  paperSlug: string
): Metadata {
  const stageLabel = stage === "prelims" ? "Prelims" : "Mains";
  const title = `${exam.shortName} ${stageLabel} ${year} ${paperName} Question Paper | QuickSevaTool`;
  const description = `Access the ${exam.shortName} (${exam.fullName}) ${stageLabel} ${year} ${paperName} question paper with practice and printable view.`;
  return buildMeta(
    title,
    description,
    `/civil-services-exams/${exam.slug}/pyq/${stage}/${year}/${paperSlug}/`,
    [
      `${exam.shortName} ${stage} ${year} ${paperName}`,
      `${exam.shortName} ${stage} ${year} PYQ`,
    ]
  );
}
