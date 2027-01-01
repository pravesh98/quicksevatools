export type MeritStatus = "Merit" | "Qualifying";
export type QuestionType = "Objective" | "Descriptive" | "Objective / Descriptive";
export type VerificationStatus = "Verified" | "Requires Verification";

export interface ExamPaper {
  paperCode: string;
  subject: string;
  marks: number;
  duration?: string;
  questionCount?: number;
  questionType: QuestionType;
  meritStatus: MeritStatus;
  qualifyingCriteria?: string;
  negativeMarking?: string;
  breakdown?: string;
  isOptional?: boolean;
  isLanguage?: boolean;
}

export interface SubjectGroup {
  groupName: string;
  subjects: string[];
}

export interface OfficialSourceInfo {
  commissionUrl: string;
  notificationUrl: string;
  syllabusUrl: string;
  cycle: string;
  lastVerifiedAt: string;
  sourceReference: string;
  patternVersion: string;
  verificationStatus: VerificationStatus;
  verificationNote?: string;
}

export interface ExamSeoMetadata {
  title: string;
  h1?: string;
  description: string;
  keywords: string[];
}

export interface CivilServiceExam {
  examId: string;
  slug: string;
  aliasSlugs: string[];
  fullName: string;
  shortName: string;
  aliases: string[];
  commission: string;
  state: string;
  isCentral: boolean;
  officialWebsite: string;
  examinationYear: string;
  patternVersion: string;
  stages: string[];
  prelimsPapers: ExamPaper[];
  prelimsQualifyingNote: string;
  prelimsSubjects: SubjectGroup[];
  mainsPapers: ExamPaper[];
  mainsNote?: string;
  optionalSubjectRequired: boolean;
  optionalSubjectNote: string;
  csatRequired: boolean;
  csatQualifying: boolean;
  hindiPaperRequired: boolean;
  englishPaperRequired: boolean;
  jpscLanguageOptions?: string[];
  interviewMarks: number;
  interviewName: string;
  interviewNote?: string;
  finalMeritNote: string;
  stateSpecificHighlights: string[];
  additionalPrepAfterUpsc: string;
  officialSources: OfficialSourceInfo;
  faqs: Array<{ q: string; a: string }>;
  seoMetadata: ExamSeoMetadata;
  linkedPyqSlug?: string;
}

export function computePrelimsTotalMarks(exam: CivilServiceExam): number {
  return exam.prelimsPapers.reduce((sum, p) => sum + p.marks, 0);
}

export function computePrelimsMeritMarks(exam: CivilServiceExam): number {
  return exam.prelimsPapers
    .filter((p) => p.meritStatus === "Merit")
    .reduce((sum, p) => sum + p.marks, 0);
}

export function computeMainsWrittenTotalMarks(exam: CivilServiceExam): number {
  return exam.mainsPapers.reduce((sum, p) => sum + p.marks, 0);
}

export function computeMainsMeritMarks(exam: CivilServiceExam): number {
  return exam.mainsPapers
    .filter((p) => p.meritStatus === "Merit")
    .reduce((sum, p) => sum + p.marks, 0);
}

export function computeMainsQualifyingExcludedMarks(exam: CivilServiceExam): number {
  return exam.mainsPapers
    .filter((p) => p.meritStatus === "Qualifying")
    .reduce((sum, p) => sum + p.marks, 0);
}

export function computeFinalMeritMarks(exam: CivilServiceExam): number {
  return computeMainsMeritMarks(exam) + exam.interviewMarks;
}

export const CIVIL_SERVICES_EXAMS: CivilServiceExam[] = [
  {
    examId: "upsc",
    slug: "upsc",
    aliasSlugs: ["upsc-cse", "ias", "cse"],
    fullName: "Civil Services Examination",
    shortName: "UPSC CSE",
    aliases: ["UPSC CSE", "IAS Exam", "Civil Services Exam", "UPSC Civil Services"],
    commission: "Union Public Service Commission (UPSC)",
    state: "Central",
    isCentral: true,
    officialWebsite: "https://upsc.gov.in",
    examinationYear: "Latest Official UPSC CSE Scheme",
    patternVersion: "UPSC-CSE-Standard-2013+",
    stages: ["Prelims", "Mains", "Personality Test"],
    prelimsPapers: [
      {
        paperCode: "Paper I",
        subject: "General Studies",
        marks: 200,
        duration: "2 hours",
        questionCount: 100,
        questionType: "Objective",
        meritStatus: "Merit",
        negativeMarking: "1/3rd (0.33) of marks assigned to the question",
      },
      {
        paperCode: "Paper II",
        subject: "CSAT (Civil Services Aptitude Test)",
        marks: 200,
        duration: "2 hours",
        questionCount: 80,
        questionType: "Objective",
        meritStatus: "Qualifying",
        qualifyingCriteria: "Minimum 33% marks (66/200) required to qualify",
        negativeMarking: "1/3rd (0.33) of marks assigned to the question",
      },
    ],
    prelimsQualifyingNote:
      "CSAT (Paper II) is qualifying with 33% marks. Only GS Paper I determines the Prelims cutoff, subject to CSAT qualification. Prelims marks are not included in final merit.",
    prelimsSubjects: [
      {
        groupName: "Prelims GS Subjects",
        subjects: [
          "Ancient History",
          "Medieval History",
          "Modern Indian History",
          "Indian National Movement",
          "Art and Culture",
          "Indian Geography",
          "World Geography",
          "Indian Polity",
          "Constitution",
          "Economy",
          "Environment",
          "Ecology and Biodiversity",
          "General Science",
          "Current Affairs",
        ],
      },
      {
        groupName: "CSAT Subjects",
        subjects: [
          "Reading comprehension",
          "Logical reasoning",
          "Analytical ability",
          "Decision-making",
          "Basic mathematics",
          "Data interpretation",
          "Mental ability",
        ],
      },
    ],
    mainsPapers: [
      {
        paperCode: "Paper A",
        subject: "Indian Language (Eighth Schedule)",
        marks: 300,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Qualifying",
        qualifyingCriteria: "25% qualifying threshold (excluded from merit)",
        isLanguage: true,
      },
      {
        paperCode: "Paper B",
        subject: "English",
        marks: 300,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Qualifying",
        qualifyingCriteria: "25% qualifying threshold (excluded from merit)",
        isLanguage: true,
      },
      {
        paperCode: "Paper I",
        subject: "Essay",
        marks: 250,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Social, political, philosophical, economic and contemporary issues.",
      },
      {
        paperCode: "Paper II",
        subject: "GS-I (History, Culture, Geography & Society)",
        marks: 250,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "History, culture, geography and Indian society.",
      },
      {
        paperCode: "Paper III",
        subject: "GS-II (Polity, Governance & IR)",
        marks: 250,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Polity, governance, Constitution, social justice and international relations.",
      },
      {
        paperCode: "Paper IV",
        subject: "GS-III (Economy, Sci-Tech, Env & Security)",
        marks: 250,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown:
          "Economy, agriculture, environment, science and technology, security and disaster management.",
      },
      {
        paperCode: "Paper V",
        subject: "GS-IV (Ethics, Integrity & Aptitude)",
        marks: 250,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Ethics, integrity, aptitude, emotional intelligence and case studies.",
      },
      {
        paperCode: "Paper VI",
        subject: "Optional Subject — Paper I",
        marks: 250,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Candidate-selected optional subject (Paper I).",
        isOptional: true,
      },
      {
        paperCode: "Paper VII",
        subject: "Optional Subject — Paper II",
        marks: 250,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Candidate-selected optional subject (Paper II).",
        isOptional: true,
      },
    ],
    optionalSubjectRequired: true,
    optionalSubjectNote: "Yes — 1 Optional Subject (2 papers of 250 marks each = 500 merit marks).",
    csatRequired: true,
    csatQualifying: true,
    hindiPaperRequired: false,
    englishPaperRequired: true,
    interviewMarks: 275,
    interviewName: "Personality Test",
    finalMeritNote: "Mains Merit (1750) + Personality Test (275) = 2025 Marks.",
    stateSpecificHighlights: ["All-India syllabus; no state-specific paper."],
    additionalPrepAfterUpsc: "Baseline benchmark — UPSC syllabus covers core GS, CSAT, Essay, and Ethics.",
    officialSources: {
      commissionUrl: "https://upsc.gov.in",
      notificationUrl: "https://upsc.gov.in/examinations/active-exams",
      syllabusUrl: "https://upsc.gov.in/examinations/previous-question-papers",
      cycle: "CSE Annual Cycle",
      lastVerifiedAt: "2026-12-31",
      sourceReference: "UPSC Civil Services Examination Rules & Notification",
      patternVersion: "2013–Present",
      verificationStatus: "Verified",
    },
    faqs: [
      {
        q: "Are UPSC Prelims marks counted in the final merit list?",
        a: "No. UPSC Prelims is strictly a screening stage. Only GS Paper I determines the Prelims cutoff (provided you score at least 33% in CSAT Paper II). Final merit is out of 2025 marks (1750 Mains + 275 Personality Test).",
      },
      {
        q: "Which papers in UPSC Mains are qualifying?",
        a: "Paper A (Indian Language, 300 marks) and Paper B (English, 300 marks) are qualifying only. Their marks are excluded from the 1750-mark Mains merit total.",
      },
    ],
    seoMetadata: {
      title: "UPSC Exam Pattern & Syllabus: IAS / CSE Prelims, Mains, Marks & Merit",
      description:
        "Complete UPSC CSE (IAS) exam pattern: Prelims 400 marks (GS + qualifying CSAT 33%), Mains 1750 merit marks (Essay, GS I-IV, Optional), Personality Test 275 marks, and 2025 final merit.",
      keywords: [
        "upsc exam pattern",
        "upsc syllabus",
        "upsc mains papers",
        "upsc prelims marks",
        "ias exam pattern",
        "cse syllabus",
        "civil services exam marks distribution",
      ],
    },
    linkedPyqSlug: "/pyq/upsc/",
  },
  {
    examId: "uppcs",
    slug: "uppsc",
    aliasSlugs: ["uppsc-pcs", "uppcs"],
    fullName: "UP Combined State/Upper Subordinate Services",
    shortName: "UPPCS",
    aliases: ["UPPCS", "UP PCS", "UPPSC PCS", "UP Civil Services"],
    commission: "Uttar Pradesh Public Service Commission (UPPSC)",
    state: "Uttar Pradesh",
    isCentral: false,
    officialWebsite: "https://uppsc.up.nic.in",
    examinationYear: "Revised UPPSC Mains Scheme (GS V & VI)",
    patternVersion: "UPPSC-2023+-No-Optional",
    stages: ["Prelims", "Mains", "Interview"],
    prelimsPapers: [
      {
        paperCode: "Paper I",
        subject: "General Studies",
        marks: 200,
        duration: "2 hours",
        questionCount: 150,
        questionType: "Objective",
        meritStatus: "Merit",
        negativeMarking: "1/3rd (0.33) negative marking",
      },
      {
        paperCode: "Paper II",
        subject: "CSAT",
        marks: 200,
        duration: "2 hours",
        questionCount: 100,
        questionType: "Objective",
        meritStatus: "Qualifying",
        qualifyingCriteria: "Minimum 33% marks required to qualify",
        negativeMarking: "1/3rd (0.33) negative marking",
      },
    ],
    prelimsQualifyingNote:
      "CSAT is qualifying with 33% marks. Only GS Paper I determines the Prelims cutoff, and Prelims marks are not added to final merit.",
    prelimsSubjects: [
      {
        groupName: "Prelims Subjects",
        subjects: [
          "History",
          "Indian National Movement",
          "Indian Culture",
          "Geography",
          "Polity",
          "Economy",
          "Environment",
          "General Science",
          "Current Affairs",
          "Uttar Pradesh-specific knowledge",
          "Mathematics",
          "Reasoning",
          "Hindi and English comprehension",
        ],
      },
    ],
    mainsPapers: [
      {
        paperCode: "Paper I",
        subject: "General Hindi",
        marks: 150,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Grammar, comprehension, translation and writing.",
        isLanguage: true,
      },
      {
        paperCode: "Paper II",
        subject: "Essay",
        marks: 150,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Social, political, economic, scientific and contemporary issues.",
      },
      {
        paperCode: "Paper III",
        subject: "GS-I",
        marks: 200,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "History, culture, geography and society.",
      },
      {
        paperCode: "Paper IV",
        subject: "GS-II",
        marks: 200,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Polity, Constitution, governance, social justice and international relations.",
      },
      {
        paperCode: "Paper V",
        subject: "GS-III",
        marks: 200,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Economy, agriculture, science, environment and security.",
      },
      {
        paperCode: "Paper VI",
        subject: "GS-IV",
        marks: 200,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Ethics, integrity, aptitude and case studies.",
      },
      {
        paperCode: "Paper VII",
        subject: "GS-V (Uttar Pradesh Specific)",
        marks: 200,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Uttar Pradesh history, culture, administration, governance and social issues.",
      },
      {
        paperCode: "Paper VIII",
        subject: "GS-VI (Uttar Pradesh Specific)",
        marks: 200,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Uttar Pradesh economy, agriculture, infrastructure, industries and development.",
      },
    ],
    optionalSubjectRequired: false,
    optionalSubjectNote: "No — Optional subjects were replaced by UP-specific GS-V & GS-VI papers.",
    csatRequired: true,
    csatQualifying: true,
    hindiPaperRequired: true,
    englishPaperRequired: false,
    interviewMarks: 100,
    interviewName: "Interview",
    finalMeritNote: "Mains Merit (1500) + Interview (100) = 1600 Marks.",
    stateSpecificHighlights: [
      "Two dedicated 200-mark Mains papers (GS-V & GS-VI) exclusively on Uttar Pradesh",
      "General Hindi (150 marks) is counted in Mains merit",
      "No Optional subject",
    ],
    additionalPrepAfterUpsc:
      "Prepare dedicated Uttar Pradesh GS-V & GS-VI (400 marks), UP-specific Prelims facts, and General Hindi (150 merit marks). No optional subject needed.",
    officialSources: {
      commissionUrl: "https://uppsc.up.nic.in",
      notificationUrl: "https://uppsc.up.nic.in/AllNotification.aspx",
      syllabusUrl: "https://uppsc.up.nic.in",
      cycle: "UPPSC Combined State / Upper Subordinate",
      lastVerifiedAt: "2026-12-31",
      sourceReference: "UPPSC PCS Revised Mains Scheme (Optional removed, GS-V & VI added)",
      patternVersion: "2023–Present",
      verificationStatus: "Verified",
    },
    faqs: [
      {
        q: "Does UPPCS still have an optional subject in Mains?",
        a: "No. UPPSC removed optional subjects and introduced two Uttar Pradesh-specific General Studies papers (GS-V and GS-VI, 200 marks each).",
      },
      {
        q: "What is the total merit score for UPPCS?",
        a: "UPPCS final merit is calculated out of 1600 marks: 1500 marks for Mains (all 8 papers including General Hindi and Essay) plus 100 marks for Interview.",
      },
    ],
    seoMetadata: {
      title: "UPPCS Exam Pattern & Syllabus: UPPSC PCS Prelims, Mains (GS I-VI) & Marks",
      description:
        "Explore the UPPSC PCS (UPPCS) exam pattern: Prelims 400 marks (GS + qualifying CSAT), Mains 1500 marks (General Hindi, Essay, GS I-VI without optional), Interview 100, and 1600 final merit.",
      keywords: [
        "uppcs exam pattern",
        "uppsc syllabus",
        "uppcs mains papers",
        "uppsc pcs marks distribution",
        "uppcs gs 5 gs 6 syllabus",
      ],
    },
    linkedPyqSlug: "/pyq/uppcs/",
  },
  {
    examId: "hcs",
    slug: "hpsc",
    aliasSlugs: ["haryana-hcs", "hcs"],
    fullName: "Haryana Civil Services",
    shortName: "HCS",
    aliases: ["HCS", "Haryana PCS", "HPSC HCS", "HPSC PCS", "Haryana Civil Services"],
    commission: "Haryana Public Service Commission (HPSC)",
    state: "Haryana",
    isCentral: false,
    officialWebsite: "https://hpsc.gov.in",
    examinationYear: "HPSC Revised Scheme",
    patternVersion: "HPSC-HCS-Revised-No-Optional",
    stages: ["Prelims", "Mains", "Interview"],
    prelimsPapers: [
      {
        paperCode: "Paper I",
        subject: "General Studies",
        marks: 100,
        duration: "2 hours",
        questionCount: 100,
        questionType: "Objective",
        meritStatus: "Merit",
        negativeMarking: "0.25 marks negative marking; 5-option OMR (option E for unattempted)",
      },
      {
        paperCode: "Paper II",
        subject: "CSAT",
        marks: 100,
        duration: "2 hours",
        questionCount: 100,
        questionType: "Objective",
        meritStatus: "Qualifying",
        qualifyingCriteria: "Minimum 33% marks required to qualify",
        negativeMarking: "0.25 marks negative marking; 5-option OMR (option E for unattempted)",
      },
    ],
    prelimsQualifyingNote:
      "CSAT is qualifying with 33% marks. Paper I (GS, 100 marks) determines the Mains shortlist. Verify negative marking and 5th-option rules against the latest HPSC notification.",
    prelimsSubjects: [
      {
        groupName: "Prelims Subjects",
        subjects: [
          "Indian History",
          "Haryana History",
          "Indian Polity",
          "Geography",
          "Economy",
          "General Science",
          "Current Affairs",
          "Haryana Culture and Economy",
          "Reasoning",
          "Mathematics",
          "Comprehension",
        ],
      },
    ],
    mainsPapers: [
      {
        paperCode: "Paper I",
        subject: "English including Essay",
        marks: 100,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Grammar, comprehension, précis and essay.",
        isLanguage: true,
      },
      {
        paperCode: "Paper II",
        subject: "Hindi including Essay",
        marks: 100,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Grammar, translation, comprehension and essay.",
        isLanguage: true,
      },
      {
        paperCode: "Paper III",
        subject: "GS-I",
        marks: 100,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "History, geography, culture and society (with Haryana-specific topics).",
      },
      {
        paperCode: "Paper IV",
        subject: "GS-II",
        marks: 100,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Constitution, polity, governance and social justice (with Haryana-specific topics).",
      },
      {
        paperCode: "Paper V",
        subject: "GS-III",
        marks: 100,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Economy, agriculture, science, environment and security (with Haryana-specific topics).",
      },
      {
        paperCode: "Paper VI",
        subject: "GS-IV",
        marks: 100,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Ethics, integrity, aptitude and case studies.",
      },
    ],
    optionalSubjectRequired: false,
    optionalSubjectNote: "No — Optional subject has been removed under the revised HPSC scheme.",
    csatRequired: true,
    csatQualifying: true,
    hindiPaperRequired: true,
    englishPaperRequired: true,
    interviewMarks: 75,
    interviewName: "Interview / Personality Test",
    finalMeritNote: "Mains Merit (600) + Interview (75) = 675 Marks.",
    stateSpecificHighlights: [
      "Haryana History, Culture, Economy & Polity integrated into GS papers",
      "6 compulsory Mains papers of 100 marks each (600 total); no Optional subject",
      "5-option OMR sheet in Prelims (darkening option E mandatory for unattempted questions)",
    ],
    additionalPrepAfterUpsc:
      "Add Haryana History, Culture, Economy, and State Polity/Schemes plus Hindi Essay & Grammar (100 merit marks). GS I–IV structure closely mirrors UPSC.",
    officialSources: {
      commissionUrl: "https://hpsc.gov.in",
      notificationUrl: "https://hpsc.gov.in/en-us/Instructions",
      syllabusUrl: "https://hpsc.gov.in/en-us/Previous-Question-Papers",
      cycle: "HCS (Ex. Br.) & Other Allied Services",
      lastVerifiedAt: "2026-12-31",
      sourceReference: "HPSC HCS Revised Exam Scheme (600 Mains + 75 Interview)",
      patternVersion: "Revised Scheme",
      verificationStatus: "Verified",
    },
    faqs: [
      {
        q: "Is there an optional subject in Haryana HCS Mains?",
        a: "No. Under the revised HPSC HCS scheme, optional subjects have been removed. Mains consists of English (100), Hindi (100), and GS Papers I–IV (100 each) for 600 marks.",
      },
      {
        q: "What is the final merit total for Haryana HCS?",
        a: "Final merit is out of 675 marks (600 Mains + 75 Interview). Prelims (200 marks) is strictly for screening.",
      },
    ],
    seoMetadata: {
      title: "Haryana HCS Exam Pattern & Syllabus: HPSC PCS Prelims, Mains (600) & Merit (675)",
      description:
        "Complete Haryana Civil Services (HPSC HCS) exam pattern: Prelims 200 marks (GS + qualifying CSAT), Revised Mains 600 marks (English, Hindi, GS I-IV, no optional), Interview 75, and 675 merit.",
      keywords: [
        "haryana hcs exam pattern",
        "haryana pcs syllabus",
        "hpsc hcs mains marks",
        "hcs prelims pattern",
      ],
    },
    linkedPyqSlug: "/pyq/hcs/",
  },
  {
    examId: "wbcs",
    slug: "wbcs",
    aliasSlugs: ["wbpcs", "wbpsc"],
    fullName: "West Bengal Civil Service",
    shortName: "WBCS",
    aliases: ["WBCS", "WBPCS", "West Bengal Civil Service", "West Bengal PCS"],
    commission: "West Bengal Public Service Commission (WBPSC)",
    state: "West Bengal",
    isCentral: false,
    officialWebsite: "https://psc.wb.gov.in",
    examinationYear: "WBPSC Group A/B/C/D Scheme",
    patternVersion: "WBPSC-Standard-Scheme",
    stages: ["Prelims", "Mains", "Personality Test"],
    prelimsPapers: [
      {
        paperCode: "Paper I",
        subject: "General Studies",
        marks: 200,
        duration: "2.5 hours",
        questionCount: 200,
        questionType: "Objective",
        meritStatus: "Merit",
        negativeMarking: "Applicable as per WBPSC notification",
      },
    ],
    prelimsQualifyingNote:
      "Single composite 200-mark screening paper (2.5 hours). Prelims marks are not counted in the final merit list.",
    prelimsSubjects: [
      {
        groupName: "Prelims Subjects",
        subjects: [
          "English Composition",
          "General Science",
          "Current Affairs",
          "Indian History",
          "Indian National Movement",
          "Geography of India",
          "West Bengal Geography",
          "Indian Polity",
          "Indian Economy",
          "General Mental Ability",
        ],
      },
    ],
    mainsPapers: [
      {
        paperCode: "Paper I",
        subject: "Bengali / Hindi / Urdu / Nepali / Santhali",
        marks: 200,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Letter writing, report writing, précis, translation and composition.",
        isLanguage: true,
      },
      {
        paperCode: "Paper II",
        subject: "English",
        marks: 200,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Letter writing, report writing, précis, translation and composition.",
        isLanguage: true,
      },
      {
        paperCode: "Paper III",
        subject: "GS-I: History and Geography",
        marks: 200,
        duration: "3 hours",
        questionType: "Objective / Descriptive",
        meritStatus: "Merit",
        breakdown: "Indian history, national movement and geography with West Bengal emphasis.",
      },
      {
        paperCode: "Paper IV",
        subject: "GS-II: Science, Environment and Current Affairs",
        marks: 200,
        duration: "3 hours",
        questionType: "Objective / Descriptive",
        meritStatus: "Merit",
        breakdown: "Science, technology, environment, general knowledge and current affairs.",
      },
      {
        paperCode: "Paper V",
        subject: "Constitution and Indian Economy",
        marks: 200,
        duration: "3 hours",
        questionType: "Objective / Descriptive",
        meritStatus: "Merit",
        breakdown: "Indian Constitution, economy and RBI.",
      },
      {
        paperCode: "Paper VI",
        subject: "Arithmetic and Reasoning",
        marks: 200,
        duration: "3 hours",
        questionType: "Objective / Descriptive",
        meritStatus: "Merit",
        breakdown: "Quantitative aptitude and logical reasoning.",
      },
      {
        paperCode: "Paper VII",
        subject: "Optional Paper I (Group A & B only)",
        marks: 200,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Applicable to Group A and Group B services only.",
        isOptional: true,
      },
      {
        paperCode: "Paper VIII",
        subject: "Optional Paper II (Group A & B only)",
        marks: 200,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Applicable to Group A and Group B services only.",
        isOptional: true,
      },
    ],
    mainsNote:
      "Compulsory Papers I–VI total 1200 marks for all groups. Optional Papers VII–VIII (400 marks) apply to Group A & B (1600 total). Verify the latest WBPSC notification as exam scheme updates may apply.",
    optionalSubjectRequired: true,
    optionalSubjectNote: "Yes for Group A & B (2 papers × 200 = 400 marks); Not required for Group C & D.",
    csatRequired: false,
    csatQualifying: false,
    hindiPaperRequired: false,
    englishPaperRequired: true,
    interviewMarks: 200,
    interviewName: "Personality Test (Group A & B)",
    interviewNote: "Group A & B: 200 marks; Group C: 150 marks; Group D: 100 marks (verify group-wise notification).",
    finalMeritNote: "Group A/B: Mains (1600) + Personality Test (200) = 1800 Marks. Group C: 1200 + 150 = 1350. Group D: 1200 + 100 = 1300.",
    stateSpecificHighlights: [
      "Group-wise merit structure (Groups A, B, C, D)",
      "West Bengal Geography & History focus in GS-I",
      "Dedicated 200-mark Arithmetic & Reasoning paper in Mains",
    ],
    additionalPrepAfterUpsc:
      "Add West Bengal Geography/History, regional language composition (Bengali/Hindi/Urdu/Nepali/Santhali), and Mains Arithmetic & Reasoning (200 marks).",
    officialSources: {
      commissionUrl: "https://psc.wb.gov.in",
      notificationUrl: "https://psc.wb.gov.in",
      syllabusUrl: "https://psc.wb.gov.in/previous_year_question_paper.jsp",
      cycle: "W.B.C.S. (Exe.) etc. Examination",
      lastVerifiedAt: "2026-12-31",
      sourceReference: "WBPSC WBCS Scheme (Group A/B/C/D)",
      patternVersion: "Group A-D Scheme",
      verificationStatus: "Requires Verification",
      verificationNote:
        "WBPSC pattern updates should be verified against the active year's official WBCS advertisement before applying.",
    },
    faqs: [
      {
        q: "Are optional subjects required for all WBCS groups?",
        a: "Optional Papers VII and VIII (400 marks total) are required only for Group A and Group B services. Group C and Group D are evaluated on the 6 compulsory papers (1200 marks) plus group-specific Personality Test marks.",
      },
      {
        q: "Does WBCS Prelims have a separate CSAT paper?",
        a: "No. WBCS Prelims consists of a single 200-mark General Studies paper (200 questions, 2.5 hours) which includes General Mental Ability.",
      },
    ],
    seoMetadata: {
      title: "WBCS Exam Pattern & Syllabus: WBPCS Prelims, Mains (Group A-D) & Merit Marks",
      description:
        "Complete WBCS (West Bengal PCS) exam pattern: Prelims 200 marks, Mains 1600 marks for Group A/B (1200 for C/D), Personality Test 200/150/100 marks, and group-wise syllabus.",
      keywords: [
        "wbcs exam pattern",
        "wbpcs mains syllabus",
        "west bengal civil service marks",
        "wbcs group a b c d pattern",
      ],
    },
    linkedPyqSlug: "/pyq/wbcs/",
  },
  {
    examId: "jpsc",
    slug: "jpsc",
    aliasSlugs: ["jharkhand-jpsc"],
    fullName: "Jharkhand Combined Civil Services",
    shortName: "JPSC",
    aliases: ["JPSC CCE", "Jharkhand PCS", "Jharkhand Combined Civil Services"],
    commission: "Jharkhand Public Service Commission (JPSC)",
    state: "Jharkhand",
    isCentral: false,
    officialWebsite: "https://jpsc.gov.in",
    examinationYear: "JPSC CCE Standard Scheme",
    patternVersion: "JPSC-CCE-6-Paper-Mains",
    stages: ["Prelims", "Mains", "Interview"],
    prelimsPapers: [
      {
        paperCode: "Paper I",
        subject: "General Studies I",
        marks: 200,
        duration: "2 hours",
        questionCount: 100,
        questionType: "Objective",
        meritStatus: "Merit",
        negativeMarking: "No negative marking",
      },
      {
        paperCode: "Paper II",
        subject: "General Studies II (Jharkhand Specific)",
        marks: 200,
        duration: "2 hours",
        questionCount: 100,
        questionType: "Objective",
        meritStatus: "Merit",
        negativeMarking: "No negative marking",
      },
    ],
    prelimsQualifyingNote:
      "Both Prelims papers (200 + 200 = 400 marks) count toward Prelims screening cutoff with no negative marking. Prelims marks do not count in final merit.",
    prelimsSubjects: [
      {
        groupName: "Prelims Subjects",
        subjects: [
          "Indian History",
          "Indian National Movement",
          "Geography",
          "Indian Polity",
          "Economy",
          "Science and Technology",
          "Environment",
          "Current Affairs",
          "Jharkhand History",
          "Jharkhand Geography",
          "Jharkhand Culture",
          "Tribal Society",
          "Jharkhand Economy",
        ],
      },
    ],
    mainsPapers: [
      {
        paperCode: "Paper I",
        subject: "General Hindi and General English",
        marks: 100,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Qualifying",
        qualifyingCriteria: "30/100 qualifying requirement (excluded from final merit)",
        isLanguage: true,
      },
      {
        paperCode: "Paper II",
        subject: "Language and Literature (15 options)",
        marks: 150,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Candidate chooses one language/literature paper from 15 notified languages.",
        isLanguage: true,
      },
      {
        paperCode: "Paper III",
        subject: "Social Sciences: History and Geography",
        marks: 200,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
      },
      {
        paperCode: "Paper IV",
        subject: "Constitution, Polity, Public Administration and Governance",
        marks: 200,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
      },
      {
        paperCode: "Paper V",
        subject: "Economy, Globalization and Sustainable Development",
        marks: 200,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
      },
      {
        paperCode: "Paper VI",
        subject: "General Science, Environment and Technology",
        marks: 200,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
      },
    ],
    mainsNote:
      "Total written papers = 1050 marks; Paper I (100 marks) is qualifying and excluded, leaving 950 Mains merit marks. Physical tests may apply to certain services.",
    optionalSubjectRequired: false,
    optionalSubjectNote: "No conventional optional subject; Paper II is a 150-mark Language & Literature paper.",
    csatRequired: false,
    csatQualifying: false,
    hindiPaperRequired: true,
    englishPaperRequired: true,
    jpscLanguageOptions: [
      "Hindi",
      "English",
      "Urdu",
      "Bengali",
      "Odia",
      "Sanskrit",
      "Santhali",
      "Panchpargania",
      "Nagpuri",
      "Mundari",
      "Kurukh",
      "Kurmali",
      "Khortha",
      "Khadia",
      "Ho",
    ],
    interviewMarks: 100,
    interviewName: "Interview",
    finalMeritNote: "Mains Merit (950, excluding Paper I) + Interview (100) = 1050 Marks.",
    stateSpecificHighlights: [
      "Dedicated 200-mark Jharkhand-specific Prelims GS Paper II",
      "No negative marking in Prelims",
      "15 regional & classical Language/Literature options in Mains Paper II (150 marks)",
    ],
    additionalPrepAfterUpsc:
      "Focus heavily on Jharkhand History, Tribal Society, CNT/SPT Acts, Geography, and Economy (200 marks in Prelims GS-II) plus one Mains Language & Literature paper (150 marks).",
    officialSources: {
      commissionUrl: "https://jpsc.gov.in",
      notificationUrl: "https://jpsc.gov.in",
      syllabusUrl: "https://jpsc.gov.in",
      cycle: "Jharkhand Combined Civil Services Examination",
      lastVerifiedAt: "2026-12-31",
      sourceReference: "JPSC Combined Civil Services Notification & Syllabus",
      patternVersion: "6-Paper Mains Scheme",
      verificationStatus: "Verified",
    },
    faqs: [
      {
        q: "How is JPSC Mains merit calculated?",
        a: "JPSC Mains has 6 papers totaling 1050 marks, but Paper I (General Hindi & General English, 100 marks) is strictly qualifying (30/100 required). Merit is calculated from Papers II–VI (950 marks) + Interview (100 marks) = 1050 total.",
      },
      {
        q: "Is there negative marking in JPSC Prelims?",
        a: "No. JPSC Prelims has two 200-mark objective papers with no negative marking.",
      },
    ],
    seoMetadata: {
      title: "JPSC Exam Pattern & Syllabus: Jharkhand PCS Prelims, Mains (950) & Merit (1050)",
      description:
        "Complete JPSC CCE (Jharkhand PCS) exam pattern: Prelims 400 marks (no negative marking), Mains 950 merit marks (Paper I qualifying 30/100), 15 language options, Interview 100, and 1050 final merit.",
      keywords: [
        "jpsc exam pattern",
        "jharkhand pcs syllabus",
        "jpsc mains papers",
        "jpsc language literature list",
      ],
    },
  },
  {
    examId: "bpsc",
    slug: "bpsc",
    aliasSlugs: ["bpsc-cce"],
    fullName: "Bihar Combined Competitive Examination",
    shortName: "BPSC",
    aliases: ["BPSC CCE", "Bihar PCS", "Bihar Combined Competitive Examination"],
    commission: "Bihar Public Service Commission (BPSC)",
    state: "Bihar",
    isCentral: false,
    officialWebsite: "https://bpsc.bihar.gov.in",
    examinationYear: "BPSC Integrated CCE Scheme",
    patternVersion: "BPSC-68th+-Essay-Scheme",
    stages: ["Prelims", "Mains", "Interview"],
    prelimsPapers: [
      {
        paperCode: "Paper I",
        subject: "General Studies",
        marks: 150,
        duration: "2 hours",
        questionCount: 150,
        questionType: "Objective",
        meritStatus: "Merit",
        negativeMarking: "1/3rd negative marking",
      },
    ],
    prelimsQualifyingNote:
      "Single 150-mark General Studies screening paper (2 hours). Prelims marks are not added to the final merit list.",
    prelimsSubjects: [
      {
        groupName: "Prelims Subjects",
        subjects: [
          "Indian History",
          "Bihar History",
          "Indian National Movement",
          "Indian Geography",
          "Bihar Geography",
          "Indian Polity",
          "Indian Economy",
          "Bihar Economy",
          "General Science",
          "Current Affairs",
          "Mental Ability",
          "Bihar-specific general knowledge",
        ],
      },
    ],
    mainsPapers: [
      {
        paperCode: "Paper I",
        subject: "General Hindi",
        marks: 100,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Qualifying",
        qualifyingCriteria: "Minimum 30% required (excluded from final merit)",
        breakdown: "Grammar, comprehension and writing.",
        isLanguage: true,
      },
      {
        paperCode: "Paper II",
        subject: "GS-I",
        marks: 300,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Modern Indian History, culture, national movement, geography & statistical analysis.",
      },
      {
        paperCode: "Paper III",
        subject: "GS-II",
        marks: 300,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Polity, economy, science, environment and current affairs.",
      },
      {
        paperCode: "Paper IV",
        subject: "Essay",
        marks: 300,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Social, political, economic and contemporary topics (including Bihar-specific issues).",
      },
      {
        paperCode: "Paper V",
        subject: "Optional Subject",
        marks: 100,
        duration: "2 hours",
        questionType: "Objective",
        meritStatus: "Qualifying",
        qualifyingCriteria: "Qualifying objective paper (excluded from final merit)",
        breakdown: "Qualifying objective paper as per applicable BPSC notification.",
        isOptional: true,
      },
    ],
    optionalSubjectRequired: true,
    optionalSubjectNote:
      "Qualifying only (100-mark MCQ paper, excluded from merit). Verify optional rules against the latest BPSC notification.",
    csatRequired: false,
    csatQualifying: false,
    hindiPaperRequired: true,
    englishPaperRequired: false,
    interviewMarks: 120,
    interviewName: "Interview",
    finalMeritNote: "Mains Merit (900: GS-I + GS-II + Essay) + Interview (120) = 1020 Marks.",
    stateSpecificHighlights: [
      "300-mark Essay paper (includes Bihar-specific proverb/theme section)",
      "General Hindi (100) and Optional Subject (100 MCQ) are qualifying only",
      "Statistical Analysis & Data Interpretation section inside GS-I",
    ],
    additionalPrepAfterUpsc:
      "Prepare Bihar History/Geography/Economy, GS-I Statistical Analysis, Bihar-specific Essay section, and qualifying General Hindi.",
    officialSources: {
      commissionUrl: "https://bpsc.bihar.gov.in",
      notificationUrl: "https://bpsc.bihar.gov.in",
      syllabusUrl: "https://bpsc.bihar.gov.in",
      cycle: "Integrated BPSC CCE",
      lastVerifiedAt: "2026-12-31",
      sourceReference: "BPSC Integrated CCE Notification (900 Mains + 120 Interview)",
      patternVersion: "68th–71st+ CCE Scheme",
      verificationStatus: "Verified",
    },
    faqs: [
      {
        q: "Is the BPSC Mains Optional paper counted in final merit?",
        a: "No. For standard CCE posts, both General Hindi (100 marks) and the objective Optional Subject (100 marks) are qualifying only. Final merit is out of 1020 marks (GS-I 300 + GS-II 300 + Essay 300 + Interview 120).",
      },
      {
        q: "Does BPSC Prelims have a CSAT paper?",
        a: "No. BPSC Prelims has a single 150-mark General Studies paper with 150 questions.",
      },
    ],
    seoMetadata: {
      title: "BPSC Exam Pattern & Syllabus: Bihar PCS Prelims (150), Mains (900) & Merit (1020)",
      description:
        "Complete BPSC CCE (Bihar PCS) exam pattern: Prelims 150 marks, Mains 900 merit marks (GS-I, GS-II, Essay) + qualifying Hindi & Optional, Interview 120, and 1020 final merit.",
      keywords: [
        "bpsc exam pattern",
        "bpsc mains papers",
        "bihar pcs syllabus",
        "71st bpsc exam pattern",
        "70th bpsc mains marks",
      ],
    },
    linkedPyqSlug: "/pyq/bpsc/",
  },
  {
    examId: "ras",
    slug: "rpsc",
    aliasSlugs: ["rajasthan-ras", "ras"],
    fullName: "Rajasthan State and Subordinate Services",
    shortName: "RPSC RAS",
    aliases: ["RAS", "RAS Exam", "Rajasthan Administrative Services", "Rajasthan PCS", "RPSC RAS"],
    commission: "Rajasthan Public Service Commission (RPSC)",
    state: "Rajasthan",
    isCentral: false,
    officialWebsite: "https://rpsc.rajasthan.gov.in",
    examinationYear: "RPSC RAS Scheme",
    patternVersion: "RPSC-RAS-800-Mains",
    stages: ["Prelims", "Mains", "Interview"],
    prelimsPapers: [
      {
        paperCode: "Paper I",
        subject: "General Knowledge and General Science",
        marks: 200,
        duration: "3 hours",
        questionCount: 150,
        questionType: "Objective",
        meritStatus: "Merit",
        negativeMarking: "1/3rd negative marking; mandatory 5th option for unattempted questions",
      },
    ],
    prelimsQualifyingNote:
      "Single 200-mark objective paper (3 hours, 150 questions). Prelims is screening only and is not included in final merit.",
    prelimsSubjects: [
      {
        groupName: "Prelims Subjects",
        subjects: [
          "Rajasthan History",
          "Rajasthan Art and Culture",
          "Rajasthan Geography",
          "Rajasthan Economy",
          "Indian History",
          "Indian Geography",
          "Indian Polity",
          "Indian Economy",
          "Science and Technology",
          "Reasoning",
          "Mathematics",
          "Current Affairs",
        ],
      },
    ],
    mainsPapers: [
      {
        paperCode: "Paper I",
        subject: "General Studies I",
        marks: 200,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "History, culture, heritage, geography and society.",
      },
      {
        paperCode: "Paper II",
        subject: "General Studies II",
        marks: 200,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Polity, Constitution, governance, public administration and international relations.",
      },
      {
        paperCode: "Paper III",
        subject: "General Studies III",
        marks: 200,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Economy, agriculture, science, technology, environment and current affairs.",
      },
      {
        paperCode: "Paper IV",
        subject: "General Hindi and General English",
        marks: 200,
        duration: "3 hours",
        questionType: "Descriptive",
        meritStatus: "Merit",
        breakdown: "Grammar, translation, comprehension and essay.",
        isLanguage: true,
      },
    ],
    optionalSubjectRequired: false,
    optionalSubjectNote: "No — RPSC RAS has no optional subject.",
    csatRequired: false,
    csatQualifying: false,
    hindiPaperRequired: true,
    englishPaperRequired: true,
    interviewMarks: 100,
    interviewName: "Interview / Personality & Viva-Voce",
    finalMeritNote: "Mains Merit (800) + Interview (100) = 900 Marks.",
    stateSpecificHighlights: [
      "Heavy weightage to Rajasthan History, Art, Culture, Geography & Economy",
      "Paper IV (General Hindi & General English, 200 marks) counts directly toward merit",
      "No Optional subject and no separate CSAT paper",
    ],
    additionalPrepAfterUpsc:
      "Add extensive Rajasthan History/Art & Culture/Geography/Economy, Mains Paper IV (Hindi & English writing, 200 merit marks), and Administrative Ethics/Public Admin units.",
    officialSources: {
      commissionUrl: "https://rpsc.rajasthan.gov.in",
      notificationUrl: "https://rpsc.rajasthan.gov.in",
      syllabusUrl: "https://rpsc.rajasthan.gov.in",
      cycle: "Rajasthan State & Subordinate Services (RAS/RTS)",
      lastVerifiedAt: "2026-12-31",
      sourceReference: "RPSC RAS Prelims & Mains Scheme (800 Mains + 100 Interview)",
      patternVersion: "800-Mark Mains Scheme",
      verificationStatus: "Verified",
      verificationNote: "Verify paper-wise sub-topics & language marks split in the active RPSC notification.",
    },
    faqs: [
      {
        q: "Does RPSC RAS have an optional subject?",
        a: "No. RPSC RAS Mains consists of 4 compulsory papers (GS-I, GS-II, GS-III, and General Hindi & General English) of 200 marks each, totaling 800 marks.",
      },
      {
        q: "What is the total merit score for RPSC RAS?",
        a: "Final merit is out of 900 marks (800 Mains + 100 Interview). Prelims (200 marks) is strictly for screening.",
      },
    ],
    seoMetadata: {
      title: "RAS Exam Pattern & Syllabus: RPSC Rajasthan PCS Prelims (200), Mains (800) & Merit (900)",
      description:
        "Complete RPSC RAS (Rajasthan PCS) exam pattern: Prelims 200 marks (GK & GS), Mains 800 marks (GS I-III + General Hindi & English, no optional), Interview 100, and 900 final merit.",
      keywords: [
        "ras exam pattern",
        "rajasthan pcs syllabus",
        "rpsc ras mains marks",
        "ras prelims pattern",
      ],
    },
  },
];

export interface CommonSyllabusRow {
  subject: string;
  upsc: string;
  uppcs: string;
  hcs: string;
  wbcs: string;
  jpsc: string;
  bpsc: string;
  ras: string;
}

export const COMMON_SYLLABUS_MATRIX: CommonSyllabusRow[] = [
  {
    subject: "History",
    upsc: "Common (Prelims & Mains GS-I)",
    uppcs: "Common + UP History (GS-V)",
    hcs: "Common + Haryana History",
    wbcs: "Common + Bengal History",
    jpsc: "Common + Jharkhand History",
    bpsc: "Common + Bihar History",
    ras: "Common + Rajasthan History",
  },
  {
    subject: "Geography",
    upsc: "Common (India & World)",
    uppcs: "Common + UP Geography",
    hcs: "Common + Haryana Geography",
    wbcs: "Common + WB Geography",
    jpsc: "Common + Jharkhand Geo",
    bpsc: "Common + Bihar Geography",
    ras: "Common + Rajasthan Geo",
  },
  {
    subject: "Polity",
    upsc: "Common (Prelims & GS-II)",
    uppcs: "Common + UP Governance (GS-V)",
    hcs: "Common + Haryana Polity",
    wbcs: "Common (Mains Paper V)",
    jpsc: "Common (Mains Paper IV)",
    bpsc: "Common (Prelims & GS-II)",
    ras: "Common (Mains GS-II)",
  },
  {
    subject: "Economy",
    upsc: "Common (Prelims & GS-III)",
    uppcs: "Common + UP Economy (GS-VI)",
    hcs: "Common + Haryana Economy",
    wbcs: "Common (Mains Paper V)",
    jpsc: "Common + Jharkhand Econ",
    bpsc: "Common + Bihar Economy",
    ras: "Common + Rajasthan Econ",
  },
  {
    subject: "Environment",
    upsc: "Common (Prelims & GS-III)",
    uppcs: "Common (Prelims & GS-III)",
    hcs: "Common (Prelims & GS-III)",
    wbcs: "Common (Mains GS-II)",
    jpsc: "Common (Mains Paper VI)",
    bpsc: "Common (Mains GS-II)",
    ras: "Common (Mains GS-III)",
  },
  {
    subject: "Science & Technology",
    upsc: "Common (Prelims & GS-III)",
    uppcs: "Common (Prelims & GS-III)",
    hcs: "Common (Prelims & GS-III)",
    wbcs: "Common (Mains GS-II)",
    jpsc: "Common (Mains Paper VI)",
    bpsc: "Common (Prelims & GS-II)",
    ras: "Common (Prelims & GS-III)",
  },
  {
    subject: "Current Affairs",
    upsc: "Common (All Stages)",
    uppcs: "Common + UP Current",
    hcs: "Common + Haryana Current",
    wbcs: "Common (Prelims & GS-II)",
    jpsc: "Common (Prelims & Mains)",
    bpsc: "Common + Bihar Current",
    ras: "Common + Rajasthan Current",
  },
  {
    subject: "Ethics",
    upsc: "Mains GS-IV (250 Merit)",
    uppcs: "Mains GS-IV (200 Merit)",
    hcs: "Mains GS-IV (100 Merit)",
    wbcs: "Not a separate paper",
    jpsc: "Governance/Pub Ad (Paper IV)",
    bpsc: "Not a separate paper",
    ras: "Admin Ethics unit (GS-II)",
  },
  {
    subject: "Reasoning",
    upsc: "Prelims CSAT (Qualifying)",
    uppcs: "Prelims CSAT (Qualifying)",
    hcs: "Prelims CSAT (Qualifying)",
    wbcs: "Prelims + Mains Paper VI (200)",
    jpsc: "Basic aptitude in Prelims",
    bpsc: "Mental Ability in Prelims",
    ras: "Prelims Reasoning & Mental Ability",
  },
  {
    subject: "Mathematics",
    upsc: "Prelims CSAT (Basic Numeracy)",
    uppcs: "Prelims CSAT (10th level)",
    hcs: "Prelims CSAT",
    wbcs: "Mains Arithmetic (Paper VI)",
    jpsc: "Basic numeracy in Prelims",
    bpsc: "Prelims + GS-I Statistics",
    ras: "Prelims Mathematics",
  },
  {
    subject: "Essay",
    upsc: "Mains Essay (250 Merit)",
    uppcs: "Mains Essay (150 Merit)",
    hcs: "Part of English & Hindi Papers",
    wbcs: "Part of Language Papers",
    jpsc: "Not a separate paper",
    bpsc: "Mains Essay (300 Merit)",
    ras: "Part of Paper IV (Hindi & Eng)",
  },
  {
    subject: "Language",
    upsc: "Indian Lang + Eng (Qualifying)",
    uppcs: "General Hindi (150 Merit)",
    hcs: "English (100) + Hindi (100) Merit",
    wbcs: "Regional Lang (200) + Eng (200)",
    jpsc: "Qualifying (100) + Lit (150)",
    bpsc: "General Hindi (100 Qualifying)",
    ras: "Hindi & English (200 Merit)",
  },
];

export function findExamBySlugOrAlias(slugOrAlias: string): CivilServiceExam | undefined {
  const q = slugOrAlias.trim().toLowerCase();
  return CIVIL_SERVICES_EXAMS.find(
    (e) =>
      e.slug === q ||
      e.examId === q ||
      e.aliasSlugs.includes(q) ||
      e.aliases.some((a) => a.toLowerCase() === q)
  );
}

export function getAllCanonicalAndAliasParams(): Array<{ slug: string }> {
  const slugs: string[] = [];
  for (const exam of CIVIL_SERVICES_EXAMS) {
    slugs.push(exam.slug);
    for (const a of exam.aliasSlugs) {
      slugs.push(a);
    }
  }
  return Array.from(new Set(slugs)).map((slug) => ({ slug }));
}
