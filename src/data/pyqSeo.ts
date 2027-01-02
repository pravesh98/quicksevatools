import type { ExamId, MainsPaperType } from "./pyqData";

export interface ExamSeoAliases {
  primary: string;
  aliases: string[];
  prelimsTerms: string[];
  mainsTerms: string[];
  cycleLabel?: (year: number) => string | null;
}

export const EXAM_SEO_MAP: Record<ExamId, ExamSeoAliases> = {
  upsc: {
    primary: "UPSC CSE",
    aliases: [
      "UPSC",
      "IAS",
      "CSE",
      "UPSC CSE",
      "UPSC IAS",
      "Civil Services Examination",
    ],
    prelimsTerms: ["Prelims", "Pre", "GS Paper 1", "GS-I", "CSAT", "Paper-II"],
    mainsTerms: ["Mains", "GS", "General Studies", "Essay"],
  },
  uppcs: {
    primary: "UPPCS",
    aliases: [
      "UPPCS",
      "UPPSC",
      "UP PCS",
      "UPPSC PCS",
      "Combined State/Upper Subordinate Services",
      "UPPCS Pre",
    ],
    prelimsTerms: ["Prelims", "Pre", "GS Paper 1", "CSAT"],
    mainsTerms: ["Mains", "GS", "General Studies", "GS-V", "GS-VI", "UP Special"],
  },
  bpsc: {
    primary: "BPSC",
    aliases: [
      "BPSC",
      "Bihar PCS",
      "BPSC CCE",
      "Combined Competitive Examination",
      "BPSC PT",
    ],
    prelimsTerms: ["Prelims", "Pre", "PT", "GS"],
    mainsTerms: ["Mains", "GS", "GS-I", "GS-II"],
    cycleLabel: (year: number) => {
      const map: Record<number, string> = {
        2025: "71st BPSC",
        2024: "70th BPSC",
        2023: "69th BPSC",
        2022: "68th BPSC",
        2021: "67th BPSC",
        2020: "66th BPSC",
      };
      return map[year] ?? null;
    },
  },
  hcs: {
    primary: "HPSC (HCS)",
    aliases: [
      "HCS",
      "HPSC",
      "HPSC PCS",
      "Haryana PCS",
      "HPSC HCS",
      "Haryana Civil Services",
    ],
    prelimsTerms: ["Prelims", "Pre", "GS", "CSAT"],
    mainsTerms: ["Mains", "GS"],
  },
  wbcs: {
    primary: "WBCS",
    aliases: [
      "WBCS",
      "WBPCS",
      "WBPSC",
      "WBPSC WBCS",
      "West Bengal PCS",
      "West Bengal Civil Service",
    ],
    prelimsTerms: ["Prelims", "Pre", "Preliminary"],
    mainsTerms: ["Mains", "GS"],
  },
  jpsc: {
    primary: "JPSC",
    aliases: [
      "JPSC",
      "JPSC CCE",
      "Jharkhand PCS",
      "Jharkhand Civil Services",
      "JPSC PT",
    ],
    prelimsTerms: ["Prelims", "PT", "GS-I", "GS-II"],
    mainsTerms: ["Mains", "GS"],
  },
  rpsc: {
    primary: "RPSC RAS",
    aliases: [
      "RPSC",
      "RAS",
      "RAS RTS",
      "Rajasthan RAS",
      "Rajasthan PCS",
      "Rajasthan Civil Services",
      "RPSC RAS",
    ],
    prelimsTerms: ["Prelims", "Pre", "GK & GS"],
    mainsTerms: ["Mains", "GS"],
  },
  hpas: {
    primary: "HPAS",
    aliases: [
      "HPAS",
      "HPPSC",
      "Himachal PCS",
      "HPPSC HPAS",
      "Himachal Pradesh Administrative Services",
      "HPAS Prelims",
    ],
    prelimsTerms: ["Prelims", "Pre", "GS"],
    mainsTerms: ["Mains", "GS"],
  },
};

export function buildExamHubSeo(examId: ExamId, shortName: string, commission: string) {
  const cfg = EXAM_SEO_MAP[examId];
  const aliasStr = cfg.aliases.slice(0, 4).join(" / ");
  const title = `${shortName} PYQ Papers (${aliasStr}) — Prelims & Mains Question Bank + PDF`;
  const description = `Download & practice ${cfg.aliases.join(", ")} Previous Year Question Papers (PYQs) for Prelims & Mains with official answer keys, topic-wise filters, and free A4 PDF print.`;

  const keywords: string[] = [];
  for (const a of cfg.aliases) {
    const al = a.toLowerCase();
    keywords.push(
      `${al} pyq`,
      `${al} previous year question paper`,
      `${al} prelims pyq`,
      `${al} mains question paper`,
      `${al} question paper pdf`,
      `prelims ${al} pyq`,
      `${al} topic wise pyq`
    );
  }
  keywords.push(`${commission.toLowerCase()} question papers`, `${shortName.toLowerCase()} pyq with answer key`);

  return {
    title,
    description,
    keywords: Array.from(new Set(keywords)),
    alsoSearchedAs: `${cfg.aliases.join(", ")} Prelims & Mains PYQs`,
  };
}

export function buildPrelimsYearSeo(
  examId: ExamId,
  shortName: string,
  commission: string,
  year: number,
  qCount: number,
  hasCsat: boolean
) {
  const cfg = EXAM_SEO_MAP[examId];
  const cycle = cfg.cycleLabel?.(year);
  const headPrefix = cycle ? `${cycle} (${shortName}) ${year}` : `${shortName} ${year}`;
  const aliasPair = cfg.aliases.slice(0, 3).join(" / ");
  const csatTag = hasCsat ? " & CSAT" : "";
  const countTag = qCount > 0 ? ` (${qCount} Qs)` : "";

  const title = `${headPrefix} Prelims Question Paper${csatTag}${countTag} — ${aliasPair} PYQ & PDF`;
  const description = `Practice ${cycle ? `${cycle} ` : ""}${cfg.aliases.slice(0, 4).join(" / ")} Prelims ${year} GS${hasCsat ? " Paper-I & CSAT Paper-II" : ""} Previous Year Question Paper (${qCount > 0 ? `${qCount} verbatim questions` : "official archive"}) with official answer key & free A4 PDF download.`;

  const keywords: string[] = [];
  for (const a of cfg.aliases) {
    const al = a.toLowerCase();
    keywords.push(
      `${al} prelims ${year}`,
      `${al} ${year} prelims`,
      `${al} pyq ${year}`,
      `${al} ${year} pyq`,
      `prelims ${al} ${year}`,
      `prelims ${al} pyq`,
      `${al} ${year} question paper`,
      `${al} ${year} question paper pdf`,
      `${al} prelims ${year} answer key`,
      `${al} pre ${year} paper`
    );
    if (hasCsat) {
      keywords.push(`${al} csat ${year}`, `${al} ${year} csat paper`);
    }
  }
  if (cycle) {
    const cl = cycle.toLowerCase();
    keywords.push(
      `${cl} prelims`,
      `${cl} prelims ${year}`,
      `${cl} question paper`,
      `${cl} answer key`,
      `${cl} pyq`
    );
  }
  keywords.push(`${commission.toLowerCase()} ${year} prelims paper`);

  return {
    title,
    description,
    keywords: Array.from(new Set(keywords)),
    alsoSearchedAs: `${cycle ? `${cycle}, ` : ""}${cfg.aliases.map((a) => `${a} Prelims ${year}`).join(", ")}`,
  };
}

export function buildMainsYearSeo(
  examId: ExamId,
  shortName: string,
  commission: string,
  year: number,
  qCount: number
) {
  const cfg = EXAM_SEO_MAP[examId];
  const cycle = cfg.cycleLabel?.(year);
  const headPrefix = cycle ? `${cycle} (${shortName}) ${year}` : `${shortName} ${year}`;
  const aliasPair = cfg.aliases.slice(0, 3).join(" / ");

  const title = `${headPrefix} Mains Question Papers (GS & Essay) — ${aliasPair} Mains PYQ + PDF`;
  const description = `Read and print ${cycle ? `${cycle} ` : ""}${cfg.aliases.slice(0, 4).join(" / ")} Mains ${year} GS & Essay question papers (${qCount > 0 ? `${qCount} verbatim questions` : "official archive"}) with marks, word limits, and A4 PDF.`;

  const keywords: string[] = [];
  for (const a of cfg.aliases) {
    const al = a.toLowerCase();
    keywords.push(
      `${al} mains ${year}`,
      `${al} ${year} mains question paper`,
      `${al} mains pyq ${year}`,
      `${al} mains gs paper ${year} pdf`,
      `mains ${al} ${year}`
    );
  }
  if (cycle) {
    const cl = cycle.toLowerCase();
    keywords.push(`${cl} mains`, `${cl} mains question paper`);
  }
  keywords.push(`${commission.toLowerCase()} mains ${year}`);

  return {
    title,
    description,
    keywords: Array.from(new Set(keywords)),
    alsoSearchedAs: `${cycle ? `${cycle} Mains, ` : ""}${cfg.aliases.map((a) => `${a} Mains ${year}`).join(", ")}`,
  };
}

export function buildMainsPaperSeo(
  examId: ExamId,
  shortName: string,
  commission: string,
  year: number,
  paperType: MainsPaperType,
  qCount: number
) {
  const cfg = EXAM_SEO_MAP[examId];
  const cycle = cfg.cycleLabel?.(year);
  const headPrefix = cycle ? `${cycle} (${shortName}) ${year}` : `${shortName} ${year}`;
  const aliasPair = cfg.aliases.slice(0, 3).join(" / ");
  const paperVariants = [
    paperType.toLowerCase(),
    paperType.toLowerCase().replace("-", " "),
    paperType.toLowerCase().replace("-", ""),
  ];
  const countTag = qCount > 0 ? ` (${qCount} Qs)` : "";

  const title = `${headPrefix} Mains ${paperType} Question Paper${countTag} — ${aliasPair} PYQ & PDF`;
  const description = `Read all ${qCount > 0 ? `${qCount} verbatim ` : ""}${cycle ? `${cycle} ` : ""}${cfg.aliases.slice(0, 4).join(" / ")} Mains ${year} ${paperType} questions with marks, word limits, approach hints, and free A4 PDF print.`;

  const keywords: string[] = [];
  for (const a of cfg.aliases) {
    const al = a.toLowerCase();
    for (const pv of paperVariants) {
      keywords.push(
        `${al} ${year} mains ${pv}`,
        `${al} mains ${pv} ${year}`,
        `${al} ${pv} ${year} question paper`,
        `${al} ${pv} ${year} pyq`
      );
    }
  }
  if (cycle) {
    keywords.push(`${cycle.toLowerCase()} mains ${paperType.toLowerCase()}`);
  }
  keywords.push(`${commission.toLowerCase()} ${year} ${paperType.toLowerCase()}`);

  return {
    title,
    description,
    keywords: Array.from(new Set(keywords)),
    alsoSearchedAs: `${cfg.aliases.map((a) => `${a} Mains ${year} ${paperType}`).join(", ")}`,
  };
}
