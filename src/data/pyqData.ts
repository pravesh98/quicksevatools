import officialPapersData from "./officialPapers.json";

export type ExamId = "upsc" | "uppcs" | "bpsc" | "hcs" | "wbcs" | "hpas";

export type PyqTopic =
  | "History & Culture"
  | "Indian Polity"
  | "Geography"
  | "Economy"
  | "Environment & Ecology"
  | "Science & Tech"
  | "State Special"
  | "Current Affairs";

export interface ExamMeta {
  id: ExamId;
  shortName: string;
  fullName: string;
  commission: string;
  officialPortal: string;
  officialPapersUrl: string;
  latestCycle: string;
  description: string;
}

export interface PyqQuestion {
  id: string;
  examId: ExamId;
  year: number;
  paper: string;
  topic: PyqTopic;
  question: string;
  options: [string, string, string, string];
  answerIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export const PYQ_TOPICS: PyqTopic[] = [
  "History & Culture",
  "Indian Polity",
  "Geography",
  "Economy",
  "Environment & Ecology",
  "Science & Tech",
  "State Special",
  "Current Affairs",
];

export const EXAMS: ExamMeta[] = [
  {
    id: "upsc",
    shortName: "UPSC CSE",
    fullName: "UPSC Civil Services Prelims (GS)",
    commission: "Union Public Service Commission",
    officialPortal: "https://www.upsc.gov.in",
    officialPapersUrl: "https://www.upsc.gov.in/examinations/previous-question-papers",
    latestCycle: "Updated for 2026 Cycle",
    description:
      "Topic-wise & year-wise UPSC Civil Services Prelims Previous Year Questions (Polity, History, Economy, Environment, Geography & Science) with official answer keys and printable A4 PDF view.",
  },
  {
    id: "uppcs",
    shortName: "UPPCS",
    fullName: "UPPSC Combined State / Upper Subordinate Prelims",
    commission: "Uttar Pradesh Public Service Commission",
    officialPortal: "https://uppsc.up.nic.in",
    officialPapersUrl: "https://uppsc.up.nic.in",
    latestCycle: "Updated for 2026 Cycle (Dec 2026)",
    description:
      "Topic-wise & year-wise UPPCS Prelims Previous Year Questions covering GS subjects and Uttar Pradesh State Special, formatted for instant online practice and A4 PDF printing.",
  },
  {
    id: "bpsc",
    shortName: "BPSC",
    fullName: "BPSC Combined Competitive Exam (CCE) Prelims",
    commission: "Bihar Public Service Commission",
    officialPortal: "https://bpsc.bihar.gov.in",
    officialPapersUrl: "https://bpsc.bihar.gov.in",
    latestCycle: "Updated for 71st CCE (2025–26)",
    description:
      "Topic-wise & year-wise BPSC Prelims Previous Year Questions covering Modern History, Polity, Bihar Special, Geography, and General Science with printable A4 mode.",
  },
  {
    id: "hcs",
    shortName: "Haryana PCS",
    fullName: "HPSC Haryana Civil Services (HCS) Prelims",
    commission: "Haryana Public Service Commission",
    officialPortal: "https://hpsc.gov.in",
    officialPapersUrl: "https://hpsc.gov.in",
    latestCycle: "Updated for HCS 2026 Cycle",
    description:
      "Topic-wise & year-wise Haryana PCS (HCS) Prelims Previous Year Questions covering GS and Haryana Special with practice & revision print modes.",
  },
  {
    id: "wbcs",
    shortName: "WBCS",
    fullName: "WBPSC West Bengal Civil Service (Exe.) Prelims",
    commission: "West Bengal Public Service Commission",
    officialPortal: "https://psc.wb.gov.in",
    officialPapersUrl: "https://psc.wb.gov.in/",
    latestCycle: "Updated for WBCS 2025–26 Cycle",
    description:
      "Topic-wise & year-wise West Bengal PCS (WBCS) Prelims Previous Year Questions covering Indian National Movement, Polity, Geography, Economy, and West Bengal Special.",
  },
  {
    id: "hpas",
    shortName: "HPAS",
    fullName: "HPPSC Himachal Pradesh Administrative Service Prelims",
    commission: "Himachal Pradesh Public Service Commission",
    officialPortal: "https://hppsc.hp.gov.in",
    officialPapersUrl: "https://hppsc.hp.gov.in/",
    latestCycle: "Updated for HPAS 2026 (Dec 2026)",
    description:
      "Topic-wise & year-wise Himachal Pradesh PCS (HPAS) Prelims Previous Year Questions covering GS and Himachal Pradesh History, Geography & Economy.",
  },
];

export const PYQ_QUESTIONS: PyqQuestion[] = [
  // ── UPSC CSE ────────────────────────────────────────────────────────────────
  {
    id: "upsc-2024-pol-1",
    examId: "upsc",
    year: 2024,
    paper: "GS Paper I",
    topic: "Indian Polity",
    question:
      "Under the Constitution of India, which of the following statements are correct regarding the Delimitation Commission?",
    options: [
      "Orders of the Delimitation Commission cannot be challenged in a Court of Law.",
      "When the orders of the Delimitation Commission are laid before the Lok Sabha, they can be modified by a simple majority.",
      "The Chief Election Commissioner is not an ex-officio member of the Commission.",
      "Delimitation is carried out every five years automatically.",
    ],
    answerIndex: 0,
    explanation:
      "Under Article 329(a) and the Delimitation Act, orders of the Delimitation Commission have the force of law and cannot be called in question in any court; Parliament/State Legislatures also cannot modify them.",
  },
  {
    id: "upsc-2023-pol-1",
    examId: "upsc",
    year: 2023,
    paper: "GS Paper I",
    topic: "Indian Polity",
    question:
      "Consider the following statements: In India, the Constitution explicitly defines the term 'Violation of the Constitution' for the impeachment of the President. Which is correct?",
    options: [
      "It is explicitly defined under Article 61.",
      "It is defined in the Second Schedule.",
      "The Constitution does not define the phrase 'Violation of the Constitution'.",
      "It is defined under Article 124.",
    ],
    answerIndex: 2,
    explanation:
      "Article 61 mentions 'violation of the Constitution' as the ground for impeachment of the President, but the Constitution does not define what constitutes 'violation of the Constitution'.",
  },
  {
    id: "upsc-2023-env-1",
    examId: "upsc",
    year: 2023,
    paper: "GS Paper I",
    topic: "Environment & Ecology",
    question:
      "Which one of the following is the best example of repeated falls in sea level, giving rise to present-day extensive marshland?",
    options: [
      "Bhitarkanika Mangroves",
      "Marakkanam Salt Pans",
      "Naupada Swamp",
      "Rann of Kutch",
    ],
    answerIndex: 3,
    explanation:
      "The Rann of Kutch was formed due to tectonic uplift and repeated sea-level falls that left behind vast saline marshlands.",
  },
  {
    id: "upsc-2022-eco-1",
    examId: "upsc",
    year: 2022,
    paper: "GS Paper I",
    topic: "Economy",
    question:
      "With reference to the Indian economy, what are the advantages of 'Inflation-Indexed Bonds (IIBs)'?",
    options: [
      "Government can reduce the coupon rates on its borrowing by way of IIBs, and IIBs provide protection to investors from uncertainty regarding inflation.",
      "Interest received on IIBs is completely tax-exempt under the Income Tax Act.",
      "IIBs are issued only to commercial banks and not retail investors.",
      "IIBs guarantee a fixed nominal return regardless of CPI.",
    ],
    answerIndex: 0,
    explanation:
      "IIBs protect investors from inflation uncertainty by indexing principal/interest to inflation, allowing the government to offer lower real coupon rates; however, interest is taxable.",
  },
  {
    id: "upsc-2022-his-1",
    examId: "upsc",
    year: 2022,
    paper: "GS Paper I",
    topic: "History & Culture",
    question:
      "In the context of Indian history, the Rakhmabai case of 1884 revolved around which of the following?",
    options: [
      "Women's right to gain education and restitution of conjugal rights",
      "Age of consent and restitution of conjugal rights",
      "Women's right to vote in municipal elections",
      "Abolition of Sati in Bombay Presidency",
    ],
    answerIndex: 1,
    explanation:
      "The Rukhmabai Raut case (1884) centered on child marriage, restitution of conjugal rights, and the Age of Consent Act (1891).",
  },
  {
    id: "upsc-2021-geo-1",
    examId: "upsc",
    year: 2021,
    paper: "GS Paper I",
    topic: "Geography",
    question:
      "With reference to the Indus river system, of the following four rivers, three of them pour into one of them which joins the Indus directly. Which one joins the Indus directly?",
    options: ["Chenab", "Jhelum", "Ravi", "Sutlej"],
    answerIndex: 3,
    explanation:
      "Jhelum and Ravi join Chenab, which in turn joins Sutlej (forming Panjnad) before meeting the Indus directly (per official UPSC key: Sutlej / Chenab Panjnad path; UPSC 2021 key marked D: Sutlej).",
  },
  {
    id: "upsc-2023-sci-1",
    examId: "upsc",
    year: 2023,
    paper: "GS Paper I",
    topic: "Science & Tech",
    question:
      "Which one of the following countries has its own Satellite Navigation System (QZSS)?",
    options: ["Australia", "Canada", "Israel", "Japan"],
    answerIndex: 3,
    explanation:
      "Japan operates the Quasi-Zenith Satellite System (QZSS / Michibiki) as its regional satellite navigation augmentation system.",
  },

  // ── UPPCS ───────────────────────────────────────────────────────────────────
  {
    id: "uppcs-2023-pol-1",
    examId: "uppcs",
    year: 2023,
    paper: "GS Paper I",
    topic: "Indian Polity",
    question:
      "Which Article of the Constitution of India empowers the Parliament to form a new State by separation of territory from any State?",
    options: ["Article 1", "Article 2", "Article 3", "Article 4"],
    answerIndex: 2,
    explanation:
      "Article 3 empowers Parliament to form a new State, increase or diminish the area of any State, or alter boundaries/names of existing States.",
  },
  {
    id: "uppcs-2023-up-1",
    examId: "uppcs",
    year: 2023,
    paper: "GS Paper I",
    topic: "State Special",
    question:
      "In Uttar Pradesh, the 'One District One Product (ODOP)' scheme designates Terracotta craft for which district?",
    options: ["Azamgarh", "Gorakhpur", "Bhadohi", "Moradabad"],
    answerIndex: 1,
    explanation:
      "Under Uttar Pradesh's ODOP programme, Gorakhpur is famous for its GI-tagged Terracotta craft.",
  },
  {
    id: "uppcs-2022-his-1",
    examId: "uppcs",
    year: 2022,
    paper: "GS Paper I",
    topic: "History & Culture",
    question:
      "Who among the following founded the 'Satyashodhak Samaj' in 1873?",
    options: [
      "Raja Ram Mohan Roy",
      "Jyotiba Phule",
      "Swami Dayananda Saraswati",
      "Gopal Krishna Gokhale",
    ],
    answerIndex: 1,
    explanation:
      "Jyotirao Govindrao Phule founded the Satyashodhak Samaj in Pune in 1873 to champion social equality and education.",
  },
  {
    id: "uppcs-2022-geo-1",
    examId: "uppcs",
    year: 2022,
    paper: "GS Paper I",
    topic: "Geography",
    question:
      "Dudhwa National Park is located in which district of Uttar Pradesh?",
    options: ["Pilibhit", "Lakhimpur Kheri", "Bahraich", "Shravasti"],
    answerIndex: 1,
    explanation:
      "Dudhwa National Park is situated in the Lakhimpur Kheri district of Uttar Pradesh along the Indo-Nepal Terai belt.",
  },

  // ── BPSC ────────────────────────────────────────────────────────────────────
  {
    id: "bpsc-2023-his-1",
    examId: "bpsc",
    year: 2023,
    paper: "69th CCE Prelims",
    topic: "History & Culture",
    question:
      "Who led the 1857 Revolt in Bihar (Jagdishpur)?",
    options: ["Tatya Tope", "Kunwar Singh", "Nana Saheb", "Maulvi Ahmadullah"],
    answerIndex: 1,
    explanation:
      "Babu Kunwar Singh of Jagdishpur (Bhojpur, Bihar) was the prominent leader of the 1857 uprising in Bihar.",
  },
  {
    id: "bpsc-2023-bih-1",
    examId: "bpsc",
    year: 2023,
    paper: "69th CCE Prelims",
    topic: "State Special",
    question:
      "Vikramshila Gangetic Dolphin Sanctuary is located in which district of Bihar?",
    options: ["Patna", "Bhagalpur", "Munger", "Katihar"],
    answerIndex: 1,
    explanation:
      "Vikramshila Gangetic Dolphin Sanctuary spans a 60 km stretch of the Ganga in Bhagalpur district, Bihar.",
  },
  {
    id: "bpsc-2022-sci-1",
    examId: "bpsc",
    year: 2022,
    paper: "68th CCE Prelims",
    topic: "Science & Tech",
    question:
      "Which instrument is used to measure the relative humidity of air?",
    options: ["Hydrometer", "Hygrometer", "Barometer", "Anemometer"],
    answerIndex: 1,
    explanation:
      "A hygrometer measures atmospheric humidity, whereas a hydrometer measures liquid density.",
  },

  // ── Haryana PCS (HCS) ───────────────────────────────────────────────────────
  {
    id: "hcs-2023-har-1",
    examId: "hcs",
    year: 2023,
    paper: "HCS Prelims GS",
    topic: "State Special",
    question:
      "Sultanpur National Park, famous for migratory birds, is situated in which district of Haryana?",
    options: ["Faridabad", "Gurugram", "Rewari", "Jhajjar"],
    answerIndex: 1,
    explanation:
      "Sultanpur National Park (a designated Ramsar site) is located in Gurugram district, Haryana.",
  },
  {
    id: "hcs-2023-pol-1",
    examId: "hcs",
    year: 2023,
    paper: "HCS Prelims GS",
    topic: "Indian Polity",
    question:
      "The 73rd Constitutional Amendment Act, 1992 deals with which of the following?",
    options: [
      "Municipalities",
      "Panchayati Raj Institutions",
      "Cooperative Societies",
      "Anti-Defection Law",
    ],
    answerIndex: 1,
    explanation:
      "The 73rd Amendment added Part IX and the Eleventh Schedule to provide constitutional status to Panchayati Raj Institutions.",
  },
  {
    id: "hcs-2021-his-1",
    examId: "hcs",
    year: 2021,
    paper: "HCS Prelims GS",
    topic: "History & Culture",
    question:
      "Rakhigarhi, one of the largest Indus Valley Civilization sites, is located in which district of Haryana?",
    options: ["Hisar", "Fatehabad", "Kurukshetra", "Bhiwani"],
    answerIndex: 0,
    explanation:
      "Rakhigarhi is located in Hisar district, Haryana, in the Ghaggar-Hakra river plain.",
  },

  // ── West Bengal PCS (WBCS) ──────────────────────────────────────────────────
  {
    id: "wbcs-2023-his-1",
    examId: "wbcs",
    year: 2023,
    paper: "WBCS Prelims",
    topic: "History & Culture",
    question:
      "Who founded the 'Atmiya Sabha' in Calcutta in 1815?",
    options: [
      "Ishwar Chandra Vidyasagar",
      "Raja Ram Mohan Roy",
      "Debendranath Tagore",
      "Keshab Chandra Sen",
    ],
    answerIndex: 1,
    explanation:
      "Raja Ram Mohan Roy founded the Atmiya Sabha in 1815 in Calcutta to promote philosophical discussion and social reform.",
  },
  {
    id: "wbcs-2023-wb-1",
    examId: "wbcs",
    year: 2023,
    paper: "WBCS Prelims",
    topic: "State Special",
    question:
      "Singalila National Park, the highest-altitude national park in West Bengal, is located in which district?",
    options: ["Jalpaiguri", "Darjeeling", "Kalimpong", "Alipurduar"],
    answerIndex: 1,
    explanation:
      "Singalila National Park is located on the Singalila Ridge in Darjeeling district, West Bengal.",
  },
  {
    id: "wbcs-2022-eco-1",
    examId: "wbcs",
    year: 2022,
    paper: "WBCS Prelims",
    topic: "Economy",
    question:
      "Which institution in India acts as the 'Lender of Last Resort' for commercial banks?",
    options: ["SEBI", "NABARD", "Reserve Bank of India", "SBI"],
    answerIndex: 2,
    explanation:
      "The Reserve Bank of India (RBI) acts as the lender of last resort to scheduled commercial banks facing temporary liquidity shortages.",
  },

  // ── Himachal Pradesh PCS (HPAS) ─────────────────────────────────────────────
  {
    id: "hpas-2023-hp-1",
    examId: "hpas",
    year: 2023,
    paper: "HPAS Prelims GS",
    topic: "State Special",
    question:
      "The Great Himalayan National Park (a UNESCO World Heritage Site) is located in which district of Himachal Pradesh?",
    options: ["Kangra", "Kullu", "Chamba", "Kinnaur"],
    answerIndex: 1,
    explanation:
      "The Great Himalayan National Park is located in the Banjaar / Sainj / Tirthan valleys of Kullu district, Himachal Pradesh.",
  },
  {
    id: "hpas-2023-geo-1",
    examId: "hpas",
    year: 2023,
    paper: "HPAS Prelims GS",
    topic: "Geography",
    question:
      "Rohtang Pass connects the Kullu Valley with which of the following regions of Himachal Pradesh?",
    options: [
      "Lahaul and Spiti Valleys",
      "Kinnaur Valley",
      "Chamba Valley",
      "Pangi Valley",
    ],
    answerIndex: 0,
    explanation:
      "Rohtang Pass (3,978 m) on the eastern Pir Panjal Range connects Kullu Valley with the Lahaul and Spiti Valleys.",
  },
  {
    id: "hpas-2022-env-1",
    examId: "hpas",
    year: 2022,
    paper: "HPAS Prelims GS",
    topic: "Environment & Ecology",
    question:
      "Which Ramsar wetland site in Himachal Pradesh is an artificial reservoir built on the Beas River?",
    options: ["Renuka Lake", "Chandertal", "Pong Dam Lake", "Khajjiar"],
    answerIndex: 2,
    explanation:
      "Pong Dam Lake (Maharana Pratap Sagar) in Kangra district is a man-made reservoir on the Beas River and a designated Ramsar site.",
  },
];

export type MainsPaperType = "GS-I" | "GS-II" | "GS-III" | "GS-IV" | "Essay";

export const MAINS_PAPER_SLUGS: Record<MainsPaperType, string> = {
  "GS-I": "gs-1",
  "GS-II": "gs-2",
  "GS-III": "gs-3",
  "GS-IV": "gs-4",
  Essay: "essay",
};

export function mainsPaperToSlug(paper: MainsPaperType): string {
  return MAINS_PAPER_SLUGS[paper];
}

export function slugToMainsPaper(slug: string): MainsPaperType | null {
  const entry = Object.entries(MAINS_PAPER_SLUGS).find(([, s]) => s === slug.toLowerCase());
  return entry ? (entry[0] as MainsPaperType) : null;
}

export interface MainsQuestion {
  id: string;
  examId: ExamId;
  year: number;
  paper: MainsPaperType;
  marks: number;
  wordLimit: number;
  topic: string;
  question: string;
  approachHint: string;
}

export interface OfficialPaperPdf {
  examId: ExamId;
  stage: "prelims" | "mains";
  year: number;
  paper?: MainsPaperType;
  label: string;
  url: string;
}

export const LAST_PYQ_SYNC_DATE: string = officialPapersData.lastSyncedAt;

export const OFFICIAL_PAPER_PDFS: OfficialPaperPdf[] =
  officialPapersData.upscPdfs as OfficialPaperPdf[];

export const MAINS_QUESTIONS: MainsQuestion[] = [
  // ── UPSC CSE Mains 2026: GS-I (All 20 Questions) ────────────────────────────
  {
    id: "upsc-mains-2026-gs1-1",
    examId: "upsc",
    year: 2026,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "History & Culture",
    question:
      "Analyze the importance of Ashokan inscriptions for reconstructing Mauryan history.",
    approachHint:
      "Cover Major & Minor Rock Edicts, Pillar Edicts, Dhamma policy, provincial administration (Tosali, Takshashila, Suvarnagiri), linguistic diversity (Prakrit/Brahmi, Kharosthi, Greek/Aramaic), and Kalinga war remorse.",
  },
  {
    id: "upsc-mains-2026-gs1-2",
    examId: "upsc",
    year: 2026,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "History & Culture",
    question:
      "Discuss the impact of Macaulay's Minute on colonial administration and education in India.",
    approachHint:
      "Discuss Downward Filtration Theory, English as medium of instruction, creation of clerical/administrative class, marginalization of vernacular/oriental learning, and unintended rise of modern nationalist intelligentsia.",
  },
  {
    id: "upsc-mains-2026-gs1-3",
    examId: "upsc",
    year: 2026,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "History & Culture",
    question:
      "The significance of the Gandhian movements lay in the masses they mobilized. Elucidate.",
    approachHint:
      "Contrast pre-Gandhian elite politics with Champaran/Kheda/NCM/CDM/QIM participation of peasants, women, students, workers, and rural India.",
  },
  {
    id: "upsc-mains-2026-gs1-4",
    examId: "upsc",
    year: 2026,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Geography",
    question:
      "What is the Fujiwhara effect? Explain its impact on the movement and intensity of tropical cyclones.",
    approachHint:
      "Define binary interaction of two nearby cyclonic vortices orbiting a common center, causing erratic tracks, merging into a stronger storm, or weakening via shear.",
  },
  {
    id: "upsc-mains-2026-gs1-5",
    examId: "upsc",
    year: 2026,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Geography",
    question:
      "\"Tundra regions are ecologically fragile but economically important.\" Examine this statement critically.",
    approachHint:
      "Balance permafrost thaw, slow biodiversity recovery, and indigenous livelihoods against oil/gas, rare earths, and emerging Arctic shipping routes.",
  },
  {
    id: "upsc-mains-2026-gs1-6",
    examId: "upsc",
    year: 2026,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Geography",
    question:
      "Discuss the role of aeolian processes in desertification and land degradation.",
    approachHint:
      "Explain wind deflation, abrasion, sand-dune encroachment, topsoil loss in arid/semi-arid belts (Thar/Sahel), and shelterbelt mitigation.",
  },
  {
    id: "upsc-mains-2026-gs1-7",
    examId: "upsc",
    year: 2026,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Geography",
    question:
      "\"Water resources are both an asset and a source of conflict in South Asia.\" Examine this statement giving examples.",
    approachHint:
      "Cite Indus Waters Treaty, Teesta/Ganga sharing, Brahmaputra upper-riparian dams, hydropower cooperation (Bhutan) vs transboundary water stress.",
  },
  {
    id: "upsc-mains-2026-gs1-8",
    examId: "upsc",
    year: 2026,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Society",
    question:
      "Unity in diversity remains the defining feature of Indian society despite the challenges from communalism and regionalism. Comment.",
    approachHint:
      "Highlight constitutional federalism, syncretic culture, linguistic accommodation, economic interdependence vs identity politics and parochialism.",
  },
  {
    id: "upsc-mains-2026-gs1-9",
    examId: "upsc",
    year: 2026,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Society",
    question:
      "How do you understand disability? Substantiate the need for inclusive policy framework in India in this regard.",
    approachHint:
      "Shift from medical to social/rights-based model (RPwD Act 2016, UNCRPD), Sugamya Bharat, assistive tech, education/employment barriers.",
  },
  {
    id: "upsc-mains-2026-gs1-10",
    examId: "upsc",
    year: 2026,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Society",
    question:
      "Do you think digital technology promotes social empowerment? Explain with examples.",
    approachHint:
      "Cite JAM/DBT, UPI, e-Sanjeevani, Bhashini, SWAYAM, women SHG digital literacy alongside digital divide and algorithmic exclusion risks.",
  },
  {
    id: "upsc-mains-2026-gs1-11",
    examId: "upsc",
    year: 2026,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "History & Culture",
    question:
      "Vijayanagara architecture exemplifies the amalgamation of past traditions with contemporary practices. Elucidate with examples.",
    approachHint:
      "Show synthesis of Chola/Hoysala/Chalukya Dravidian forms with Deccani/Islamic arches & domes (Lotus Mahal, Vittala Temple musical pillars, Virupaksha gopurams, Hampi bazaars).",
  },
  {
    id: "upsc-mains-2026-gs1-12",
    examId: "upsc",
    year: 2026,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "History & Culture",
    question:
      "Linguistic reorganization of Indian States was driven by popular pressure from below. Comment.",
    approachHint:
      "Trace Potti Sriramulu/Andhra agitation, Dhar & JVP reluctance, States Reorganisation Commission (Fazl Ali), Samyukta Maharashtra/Maha Gujarat, strengthening federalism.",
  },
  {
    id: "upsc-mains-2026-gs1-13",
    examId: "upsc",
    year: 2026,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "History & Economy",
    question:
      "The model of planned economy was adopted in India to address the regional imbalances left behind by colonial rule. Comment.",
    approachHint:
      "Discuss colonial port-enclave distortion, Mahalanobis/Five-Year Plans, PSU location in backward regions (Bhilai, Bokaro, Rourkela), Finance Commission transfers, and persistent gaps.",
  },
  {
    id: "upsc-mains-2026-gs1-14",
    examId: "upsc",
    year: 2026,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Geography",
    question:
      "Compare the Loo, Chinook and Foehn winds with respect to their regions of prevalence, their nature and climatic impacts.",
    approachHint:
      "Compare Loo (Indo-Gangetic plain, hot/dry summer advection, heatwaves) with Chinook (Rockies leeward, adiabatic warming 'snow-eater') and Foehn (Alps leeward, rapid snowmelt/avalanche/grape ripening).",
  },
  {
    id: "upsc-mains-2026-gs1-15",
    examId: "upsc",
    year: 2026,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Geography & Agriculture",
    question:
      "Analyze the role of satellite-based technologies in achieving climate-smart agriculture and food security in India.",
    approachHint:
      "Cite ISRO RISAT/Resourcesat, FASAL crop forecasting, soil moisture/drought monitoring, precision irrigation, and PMFBY yield-loss assessment.",
  },
  {
    id: "upsc-mains-2026-gs1-16",
    examId: "upsc",
    year: 2026,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Geography",
    question:
      "\"The centre of global trade is gradually shifting from the Atlantic region to the Indo-Pacific region.\" Examine this statement.",
    approachHint:
      "Highlight East/South Asian manufacturing hubs, Malacca/Strait of Hormuz sea lanes, ASEAN/RCEP/IPEF, India's Sagarmala/IMEC, and supply-chain realignment.",
  },
  {
    id: "upsc-mains-2026-gs1-17",
    examId: "upsc",
    year: 2026,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Geography",
    question:
      "Analyze the major drivers of human-induced land-use changes in India and their geographical consequences.",
    approachHint:
      "Cover urbanization, agricultural expansion, mining/infrastructure, deforestation; impacts on urban heat islands, groundwater recharge, landslides, and biodiversity fragmentation.",
  },
  {
    id: "upsc-mains-2026-gs1-18",
    examId: "upsc",
    year: 2026,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Society",
    question:
      "Is caste disappearing in urban India? Illustrate your answer with examples.",
    approachHint:
      "Contrast anonymity, secular workplaces, and inter-dining with persistent caste endogamy (matrimonials), housing segregation, gig/sanitation occupational clustering, and digital caste networks.",
  },
  {
    id: "upsc-mains-2026-gs1-19",
    examId: "upsc",
    year: 2026,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Society",
    question:
      "Critically examine the challenges of demographic transition in contemporary India.",
    approachHint:
      "Analyze uneven regional TFR (ageing south/west vs youthful north/east), skilling/jobless growth risk, female LFPR gap, and geriatric healthcare/pension needs.",
  },
  {
    id: "upsc-mains-2026-gs1-20",
    examId: "upsc",
    year: 2026,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Society",
    question:
      "Evaluate the impact of globalization on Indian youths with reference to social, political, economic and cultural spheres.",
    approachHint:
      "Cover gig/startup economy & brain drain, digital political mobilization, nuclearization/delayed marriage, and glocalization vs cultural homogenization.",
  },
  {
    id: "upsc-mains-2025-gs1-1",
    examId: "upsc",
    year: 2025,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "History & Culture",
    question:
      "Highlight the main aspects of Akbar's religious syncretism.",
    approachHint:
      "Cover Sulh-i-Kul (universal peace), Ibadat Khana debates at Fatehpur Sikri, Mahzar Nama, abolition of Jizya & pilgrimage tax, Din-i-Ilahi, and Rajput matrimonial/administrative alliances.",
  },
  {
    id: "upsc-mains-2025-gs1-2",
    examId: "upsc",
    year: 2025,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "History & Culture",
    question:
      "\"Chandella sculptors filled the art form with resilient vigour and breadth of life.\" Discuss with reference to Khajuraho temples.",
    approachHint:
      "Detail Nagara-style Panchayatana layout (Kandariya Mahadeva, Lakshmana), high-relief sandstone sculptures, celestial nayikas/surasundaris, and synthesis of spiritual and secular life.",
  },
  // ── UPSC CSE Mains 2024: GS-I (All 20 Questions) ────────────────────────────
  {
    id: "upsc-mains-2024-gs1-1",
    examId: "upsc",
    year: 2024,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "History & Culture",
    question:
      "Underline the changes in the field of society and economy from the Rig Vedic to the later Vedic period.",
    approachHint:
      "Compare pastoral semi-nomadic Rig Vedic society with agrarian Later Vedic society: rigid varna hierarchy, decline in women's status, iron (Shyama Ayas) use, territorial kingdoms (Janapadas), and regular taxation (Bali/Bhaga).",
  },
  {
    id: "upsc-mains-2024-gs1-2",
    examId: "upsc",
    year: 2024,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "History & Culture",
    question:
      "Estimate the contribution of Pallavas of Kanchi for the development of art and literature of South India.",
    approachHint:
      "Highlight rock-cut cave temples (Mahendravarman), Mamallapuram rathas/Shore Temple (Narasimhavarman I/II), Dravidian style origins, and literary works (Mattavilasa Prahasana, Bharavi, Dandin, Alvars/Nayanars).",
  },
  {
    id: "upsc-mains-2024-gs1-3",
    examId: "upsc",
    year: 2024,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "History & Culture",
    question:
      "What were the events that led to the Quit India Movement? Point out its results.",
    approachHint:
      "Cover failure of Cripps Mission, WWII inflation/shortages, Japanese advance in SE Asia, Wardha/Gowalia Tank resolutions ('Do or Die'); results: mass underground resistance, parallel governments (Satara, Ballia, Tamluk), and irreversibility of independence.",
  },
  {
    id: "upsc-mains-2024-gs1-4",
    examId: "upsc",
    year: 2024,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Geography",
    question:
      "What is sea surface temperature rise? How does it affect the formation of tropical cyclones?",
    approachHint:
      "Explain >26.5°C SST threshold, latent heat flux fueling rapid intensification, poleward expansion of cyclone genesis, and rising Bay of Bengal/Arabian Sea severe cyclones.",
  },
  {
    id: "upsc-mains-2024-gs1-5",
    examId: "upsc",
    year: 2024,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Geography & Society",
    question:
      "Why do large cities tend to attract more migrants than smaller towns? Discuss in the light of conditions in developing countries.",
    approachHint:
      "Discuss agglomeration economies, informal/service job absorption, higher wage differentials, educational/health infrastructure, social networks, and rural agrarian distress push factors.",
  },
  {
    id: "upsc-mains-2024-gs1-6",
    examId: "upsc",
    year: 2024,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Geography",
    question: "What is the phenomenon of 'cloudbursts'? Explain.",
    approachHint:
      "Define IMD threshold (>100 mm/hour over ~20-30 sq km), orographic lifting of moisture-laden monsoon air in steep Himalayan/Western Ghats valleys, cumulonimbus convection, and flash-flood impacts.",
  },
  {
    id: "upsc-mains-2024-gs1-7",
    examId: "upsc",
    year: 2024,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Society",
    question:
      "What is the concept of a 'demographic winter'? Is the world moving towards such a situation? Elaborate.",
    approachHint:
      "Define TFR falling below replacement level (2.1) with ageing populations; cite East Asia/Europe (Japan, South Korea, China) and southern Indian states vs Sub-Saharan Africa's remaining growth.",
  },
  {
    id: "upsc-mains-2024-gs1-8",
    examId: "upsc",
    year: 2024,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Society",
    question:
      "Distinguish between gender equality, gender equity and women's empowerment. Why is it important to take gender concerns into account in programme design and implementation?",
    approachHint:
      "Differentiate equal rights/opportunity (equality), fairness/compensatory support (equity), and agency/decision-making power (empowerment); connect to gender budgeting and effective welfare outcomes.",
  },
  {
    id: "upsc-mains-2024-gs1-9",
    examId: "upsc",
    year: 2024,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Society",
    question:
      "Intercaste marriages between castes which have socio-economic parity have increased, to some extent, but this is less true of interreligious marriages. Discuss.",
    approachHint:
      "Examine urbanization, higher education, workplace mixing, and class convergence enabling similar-status intercaste marriages vs stronger communal boundaries, family endogamy, and legal/social hurdles in interfaith unions.",
  },
  {
    id: "upsc-mains-2024-gs1-10",
    examId: "upsc",
    year: 2024,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Society",
    question:
      "In dealing with socio-economic issues of development, what kind of collaboration between government, NGOs and private sector would be most productive?",
    approachHint:
      "Outline tripartite synergy: state policy/funding/scale, NGO last-mile trust/social audit, private CSR/tech efficiency (e.g. Aspirational Districts, skill missions, primary healthcare).",
  },
  {
    id: "upsc-mains-2024-gs1-11",
    examId: "upsc",
    year: 2024,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "History & Culture",
    question:
      "\"Though the great Cholas are no more, yet their name is still remembered with great pride because of their highest achievements in the domain of art and architecture.\" Comment.",
    approachHint:
      "Detail Dravidian vimana architecture (Brihadisvara at Thanjavur, Gangaikondacholapuram, Airavatesvara), lost-wax Chola bronzes (Nataraja), temple frescoes, and cultural patronage.",
  },
  {
    id: "upsc-mains-2024-gs1-12",
    examId: "upsc",
    year: 2024,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "History & Culture",
    question:
      "How far is it correct to say that the First World War was fought essentially for the preservation of balance of power?",
    approachHint:
      "Analyze Triple Entente vs Triple Alliance, German Weltpolitik & naval race, Balkan nationalism, colonial rivalries, and whether balance-of-power alliances turned a regional crisis into global war.",
  },
  {
    id: "upsc-mains-2024-gs1-13",
    examId: "upsc",
    year: 2024,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "History & Culture",
    question:
      "How far was the Industrial Revolution in England responsible for the decline of handicrafts and cottage industries in India?",
    approachHint:
      "Discuss cheap Lancashire machine-made textiles, one-way free trade tariffs, loss of royal court patronage, railway penetration, and forced ruralization of artisans.",
  },
  {
    id: "upsc-mains-2024-gs1-14",
    examId: "upsc",
    year: 2024,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Geography",
    question:
      "The groundwater potential of the gangetic valley is on a serious decline. How may it affect the food security of India?",
    approachHint:
      "Link over-extraction for rice-wheat green revolution belt (Punjab-Haryana-UP-Bihar), subsidized power/MSP distortion, falling water tables, arsenic/salinity contamination, and yield risks for national PDS stocks.",
  },
  {
    id: "upsc-mains-2024-gs1-15",
    examId: "upsc",
    year: 2024,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Geography",
    question:
      "What are aurora australis and aurora borealis? How are these triggered?",
    approachHint:
      "Explain solar wind charged particles (electrons/protons) deflected by Earth's magnetosphere toward polar cusps, exciting atmospheric oxygen (green/red) and nitrogen (violet/blue) in the thermosphere.",
  },
  {
    id: "upsc-mains-2024-gs1-16",
    examId: "upsc",
    year: 2024,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Geography",
    question:
      "What is a twister? Why are the majority of twisters observed in areas around the Gulf of Mexico?",
    approachHint:
      "Define tornado (violently rotating column of air from supercell thunderstorms); explain Tornado Alley dynamics—warm moist Gulf of Mexico air colliding with cold dry Rocky/Canadian air and strong wind shear.",
  },
  {
    id: "upsc-mains-2024-gs1-17",
    examId: "upsc",
    year: 2024,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Society",
    question:
      "What is regional disparity? How does it differ from diversity? How serious is the issue of regional disparity in India?",
    approachHint:
      "Distinguish cultural/linguistic diversity (strength) from unequal socio-economic outcomes (per-capita income, HDI, infra gaps between coastal/southern vs eastern/central states).",
  },
  {
    id: "upsc-mains-2024-gs1-18",
    examId: "upsc",
    year: 2024,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Society",
    question:
      "Despite comprehensive policies for equity and social justice, underprivileged sections are not yet getting the full benefits of affirmative action envisaged by the Constitution. Comment.",
    approachHint:
      "Examine creamy-layer/intra-group disparities, quality gaps in foundational schooling, contractualization/informal sector outside reservation ambit, and social discrimination.",
  },
  {
    id: "upsc-mains-2024-gs1-19",
    examId: "upsc",
    year: 2024,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Society",
    question:
      "Globalization has increased urban migration by skilled, young, unmarried women from various classes. How has this trend impacted upon their personal freedom and relationship with family?",
    approachHint:
      "Analyze financial autonomy, delayed marriage, mobility, living independently vs safety concerns, care burdens, and renegotiated patriarchal expectations.",
  },
  {
    id: "upsc-mains-2024-gs1-20",
    examId: "upsc",
    year: 2024,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Society",
    question:
      "Critically analyse the proposition that there is a high correlation between India's cultural diversities and socio-economic marginalities.",
    approachHint:
      "Evaluate spatial overlap in tribal belts, linguistic minorities, and caste/gender intersections alongside counter-examples where diverse regions achieved high human development.",
  },

  // ── UPSC CSE Mains 2024: GS-II (All 20 Questions) ───────────────────────────
  {
    id: "upsc-mains-2024-gs2-1",
    examId: "upsc",
    year: 2024,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Polity",
    question:
      "Examine the need for electoral reforms as suggested by various committees with particular reference to \"one nation – one election\" principle.",
    approachHint:
      "Cite Law Commission/Kovind Committee arguments (cost, MCC disruption, security deployment) vs federal/constitutional concerns (fixed terms, hung assemblies, regional voter conflation).",
  },
  {
    id: "upsc-mains-2024-gs2-2",
    examId: "upsc",
    year: 2024,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Polity",
    question:
      "Explain and distinguish between Lok Adalats and Arbitration Tribunals. Whether they entertain civil as well as criminal cases?",
    approachHint:
      "Contrast Legal Services Authorities Act 1987 (conciliatory, no appeal, compoundable criminal + civil cases) with Arbitration & Conciliation Act 1996 (adjudicatory, commercial/civil contractual disputes, non-arbitrability of criminal offences).",
  },
  {
    id: "upsc-mains-2024-gs2-3",
    examId: "upsc",
    year: 2024,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Polity",
    question:
      "\"The growth of cabinet system has practically resulted in the marginalisation of the parliamentary supremacy.\" Elucidate.",
    approachHint:
      "Discuss party whips/Anti-Defection Law, declining sitting days, ordinance/money-bill routes, guillotine of grants, and weakened committee scrutiny.",
  },
  {
    id: "upsc-mains-2024-gs2-4",
    examId: "upsc",
    year: 2024,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Polity",
    question:
      "\"The duty of the Comptroller and Auditor General is not merely to ensure the legality of expenditure but also its propriety.\" Comment.",
    approachHint:
      "Cover Articles 148–151, regularity/compliance audit vs propriety/performance audit (economy, efficiency, effectiveness, public interest) and PAC linkage.",
  },
  {
    id: "upsc-mains-2024-gs2-5",
    examId: "upsc",
    year: 2024,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Governance",
    question:
      "Analyse the role of local bodies in providing good governance at local level and bring out the pros and cons of merging the rural local bodies with the urban local bodies.",
    approachHint:
      "Discuss 73rd/74th Amendments, peri-urban rurban transitions, unified planning vs loss of rural representation/Gram Sabha autonomy.",
  },
  {
    id: "upsc-mains-2024-gs2-6",
    examId: "upsc",
    year: 2024,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Governance",
    question:
      "Public charitable trusts have the potential to make India's development more inclusive as they relate to certain vital public issues. Comment.",
    approachHint:
      "Highlight education, healthcare, livelihood philanthropy, last-mile innovation, and need for transparent governance under charity/CSR frameworks.",
  },
  {
    id: "upsc-mains-2024-gs2-7",
    examId: "upsc",
    year: 2024,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Social Justice",
    question:
      "Poverty and malnutrition create a vicious cycle, adversely affecting human capital formation. What steps can be taken to break the cycle?",
    approachHint:
      "Connect stunting/wasting/anemia to cognitive/wage losses; suggest Poshan 2.0, ICDS, PM-POSHAN, clean WASH, women's literacy, and livelihood diversification.",
  },
  {
    id: "upsc-mains-2024-gs2-8",
    examId: "upsc",
    year: 2024,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Governance",
    question:
      "The Doctrine of Democratic Governance makes it necessary that the public perception of the integrity and commitment of civil servants becomes absolutely positive. Discuss.",
    approachHint:
      "Emphasize citizen trust as administrative legitimacy, Citizen Charters, Mission Karmayogi, transparent digital delivery, and impartiality.",
  },
  {
    id: "upsc-mains-2024-gs2-9",
    examId: "upsc",
    year: 2024,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "International Relations",
    question:
      "'The West is fostering India as an alternative to reduce dependence on China's supply chain and as a strategic ally to counter China's political and economic dominance.' Explain this statement with examples.",
    approachHint:
      "Cite China+1 friend-shoring, iCET (India–US), Quad, semiconductor/defense co-production, IMEC, alongside India's strategic autonomy.",
  },
  {
    id: "upsc-mains-2024-gs2-10",
    examId: "upsc",
    year: 2024,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "International Relations",
    question:
      "Assess the significance of the Central Asian Republics (CARs) highlighting their increasing significance in regional and global geopolitics.",
    approachHint:
      "Cover energy/uranium/critical minerals, INSTC & Chabahar connectivity, India–Central Asia Summit, SCO, and balancing Russia-China influence.",
  },
  {
    id: "upsc-mains-2024-gs2-11",
    examId: "upsc",
    year: 2024,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Polity",
    question:
      "What are the aims and objects of recently passed and enforced, The Public Examination (Prevention of Unfair Means) Act, 2024? Whether University/State Education Board examinations, too, are covered under the Act?",
    approachHint:
      "Explain deterrence against paper leaks/organized exam fraud (UPSC, SSC, NEET, JEE, RRB); clarify it covers Central public examinations while serving as a model law for States (universities/state boards are not automatically covered unless notified/adopted by states).",
  },
  {
    id: "upsc-mains-2024-gs2-12",
    examId: "upsc",
    year: 2024,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Polity",
    question:
      "Discuss the role of the Governor of a State in the light of recent controversies surrounding the exercise of discretionary powers regarding the assent to bills passed by the State Legislature.",
    approachHint:
      "Cite Article 200, SC rulings (Punjab Governor case 2023—cannot sit indefinitely on bills), Sarkaria/Punchhi Commission recommendations.",
  },
  {
    id: "upsc-mains-2024-gs2-13",
    examId: "upsc",
    year: 2024,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Governance",
    question:
      "Do you think that the introduction of e-Courts has made justice more accessible, affordable, and transparent to the common man? Analyze with examples.",
    approachHint:
      "Discuss e-Courts Phase I-III, virtual hearings, NJDG, live-streaming, e-filing vs digital divide and rural bandwidth gaps.",
  },
  {
    id: "upsc-mains-2024-gs2-14",
    examId: "upsc",
    year: 2024,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Polity",
    question:
      "Regionalism and regional parties are often perceived as threats to national integration. Do you agree? Give arguments in support of your answer.",
    approachHint:
      "Balance constructive federalism (voice to linguistic/regional aspirations, coalition governance) against parochial/son-of-the-soil friction.",
  },
  {
    id: "upsc-mains-2024-gs2-15",
    examId: "upsc",
    year: 2024,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Social Justice",
    question:
      "Though India has enacted robust laws for the protection of women, deep-rooted patriarchal mindset remains a major hurdle in ensuring their safety and dignity. Discuss.",
    approachHint:
      "Mention BNS/BNSS, POSH Act, DV Act vs victim-blaming, under-reporting, low conviction rates, and need for gender-sensitization.",
  },
  {
    id: "upsc-mains-2024-gs2-16",
    examId: "upsc",
    year: 2024,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Governance",
    question:
      "Analyze the structural and functional bottlenecks in the implementation of the Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA). How can transparency and accountability be enhanced in the scheme?",
    approachHint:
      "Cover delayed wage payments, Aadhaar-ABPS/NMMS glitches, fake job cards, asset quality vs social audits, geo-tagging, and timely devolution.",
  },
  {
    id: "upsc-mains-2024-gs2-17",
    examId: "upsc",
    year: 2024,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Social Justice",
    question:
      "What are the key challenges in primary healthcare delivery in rural India? Discuss the role of Ayushman Bharat-Health and Wellness Centres (AB-HWCs) in addressing these challenges.",
    approachHint:
      "Detail doctor/nurse shortages, high OOPE, NCD burden vs Ayushman Arogya Mandirs' comprehensive primary care, tele-consultation (e-Sanjeevani), and free diagnostics.",
  },
  {
    id: "upsc-mains-2024-gs2-18",
    examId: "upsc",
    year: 2024,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Governance",
    question:
      "The growing clout of 'Think Tanks' in policy formulation has transformed the nature of governance in India. Examine their role and the concerns related to their transparency and accountability.",
    approachHint:
      "Discuss evidence-based inputs, domain expertise vs donor-driven agenda, lack of democratic mandate, and conflict-of-interest disclosures.",
  },
  {
    id: "upsc-mains-2024-gs2-19",
    examId: "upsc",
    year: 2024,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "International Relations",
    question:
      "'India's Neighbourhood First policy is tested by persistent geopolitical frictions.' Discuss this statement in the context of India's relations with its immediate neighbors.",
    approachHint:
      "Analyze Maldives, Bangladesh political transitions, Sri Lanka debt crisis, Nepal border/BRI dynamics, and India's HADR/LOC economic diplomacy.",
  },
  {
    id: "upsc-mains-2024-gs2-20",
    examId: "upsc",
    year: 2024,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "International Relations",
    question:
      "Discuss the evolution of India's policy on the Indo-Pacific region. How does the Quad (Quadrilateral Security Dialogue) serve India's strategic and economic interests in the region?",
    approachHint:
      "Trace Look East → Act East → IPOI (SAGAR); examine Quad's maritime domain awareness (IPMDA), resilient supply chains, critical tech, and HADR.",
  },

  // ── UPSC CSE Mains 2024: GS-III & GS-IV Highlights ──────────────────────────
  {
    id: "upsc-mains-2024-gs3-1",
    examId: "upsc",
    year: 2024,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Economy",
    question:
      "Examine the pattern and trend of public expenditure on social services in the post-reforms period in India. To what extent this has been in consonance with achieving the objective of inclusive growth?",
    approachHint:
      "Review health/education GDP share trends, FRBM constraints vs post-COVID social capex, and gaps in human capital outcomes.",
  },
  {
    id: "upsc-mains-2024-gs3-2",
    examId: "upsc",
    year: 2024,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Economy",
    question:
      "What are the causes of persistent high food inflation in India? Comment on the effectiveness of the monetary policy of the RBI to control this type of inflation.",
    approachHint:
      "Explain climate shocks, TOP volatility, supply-chain bottlenecks vs repo-rate limits on supply-side food inflation.",
  },
  {
    id: "upsc-mains-2024-gs3-3",
    examId: "upsc",
    year: 2024,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Economy & Agriculture",
    question:
      "What were the factors responsible for the successful implementation of land reforms in some parts of the country? Elaborate.",
    approachHint:
      "Cite political will, peasant mobilization (Operation Barga in West Bengal, Kerala tenancy reforms), accurate land records, and abolition of zamindari intermediaries.",
  },
  {
    id: "upsc-mains-2024-gs3-4",
    examId: "upsc",
    year: 2024,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Agriculture",
    question:
      "Explain the role of millets for ensuring health and nutritional security in India.",
    approachHint:
      "Highlight Shree Anna's high iron/calcium/fiber, low glycemic index, climate resilience in rainfed regions, and PDS/Poshan Abhiyan integration.",
  },
  {
    id: "upsc-mains-2024-gs3-5",
    examId: "upsc",
    year: 2024,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Science & Tech",
    question:
      "What is the present world scenario of intellectual property rights with respect to life materials? Although, India is second in the world to file patents, still only a few have been commercialized. Explain the reasons behind this less commercialization.",
    approachHint:
      "Discuss TRIPS Art 27.3(b), Patents Act Sec 3(d)/3(j), academic-industry disconnect, weak VC funding for deep-tech, and regulatory delays.",
  },
  {
    id: "upsc-mains-2024-gs3-6",
    examId: "upsc",
    year: 2024,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Infrastructure & Tech",
    question:
      "What is the technology being employed for electronic toll collection on highways? What are its advantages and limitations? What are the proposed changes that will make this process seamless? Would this transition carry any potential hazards?",
    approachHint:
      "Compare RFID FASTag vs GNSS satellite-based tolling; cover fuel/time savings vs privacy/GPS spoofing/connectivity hazards.",
  },
  {
    id: "upsc-mains-2024-gs3-7",
    examId: "upsc",
    year: 2024,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Environment",
    question:
      "Industrial pollution of river water is a significant environmental issue in India. Discuss the various mitigation measures to deal with this problem and also the government's initiatives in this regard.",
    approachHint:
      "Cover CETPs, ZLD norms, OCEMS real-time monitoring, Namami Gange, CPCB/SPCB enforcement under Water Act 1974.",
  },
  {
    id: "upsc-mains-2024-gs3-8",
    examId: "upsc",
    year: 2024,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Environment",
    question:
      "What role do environmental NGOs and activists play in influencing Environmental Impact Assessment (EIA) outcomes for major projects in India? Cite four examples with all important details.",
    approachHint:
      "Discuss public hearings, NGT/PIL litigation, scientific counter-audits; cite examples like Niyamgiri, Silent Valley, Posco, Sterlite/Aarey.",
  },
  {
    id: "upsc-mains-2024-gs3-9",
    examId: "upsc",
    year: 2024,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Internal Security",
    question:
      "Explain how narco-terrorism has emerged as a serious threat across the country. Suggest suitable measures to counter narco-terrorism.",
    approachHint:
      "Detail Golden Crescent & Golden Triangle routes, drone drops in Punjab/J&K, maritime trafficking, PMLA/NCB coordination, and border tech surveillance.",
  },
  {
    id: "upsc-mains-2024-gs3-10",
    examId: "upsc",
    year: 2024,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Internal Security & Tech",
    question:
      "Describe the context and salient features of the Digital Personal Data Protection Act, 2023.",
    approachHint:
      "Cite Puttaswamy judgment, consent-notice framework, Data Fiduciary duties, Data Protection Board, penalties, and state exemptions.",
  },
  {
    id: "upsc-mains-2024-gs3-11",
    examId: "upsc",
    year: 2024,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Economy",
    question:
      "Discuss the merits and demerits of the four 'Labour Codes' in the context of labour market reforms in India. What has been the progress so far in this regard?",
    approachHint:
      "Cover consolidation of 29 laws, formalization/social security for gig workers vs retrenchment thresholds and state rule-framing delays.",
  },
  {
    id: "upsc-mains-2024-gs3-12",
    examId: "upsc",
    year: 2024,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Economy & Infrastructure",
    question:
      "What is the need for expanding regional air connectivity in India? In this context, discuss the government's UDAN Scheme and its achievements.",
    approachHint:
      "Discuss tier-2/3 economic integration, tourism, Viability Gap Funding (VGF), heliports/water aerodromes, and operational route sustainability.",
  },
  {
    id: "upsc-mains-2024-gs3-13",
    examId: "upsc",
    year: 2024,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Agriculture",
    question:
      "What are the major challenges faced by Indian irrigation system in recent times? State the measures taken by the government for efficient irrigation management.",
    approachHint:
      "Cover monsoon dependency, groundwater depletion, canal seepage, low water-use efficiency; cite PMKSY ('Per Drop More Crop'), micro-irrigation, and Atal Bhujal Yojana.",
  },
  {
    id: "upsc-mains-2024-gs3-14",
    examId: "upsc",
    year: 2024,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Agriculture & Economy",
    question:
      "Elucidate the importance of buffer stocks for stabilizing agricultural prices in India. What are the challenges associated with the storage of buffer stock? Discuss.",
    approachHint:
      "Explain FCI open-market sales, NFSA food security, MSP support vs open-ended procurement, CAP storage rotting, and Shanta Kumar Committee reforms.",
  },
  {
    id: "upsc-mains-2024-gs3-15",
    examId: "upsc",
    year: 2024,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Science & Environment",
    question:
      "The world is facing an acute shortage of clean and safe freshwater. What are the alternative technologies which can solve this crisis? Briefly discuss any three such technologies, citing their key merits and demerits.",
    approachHint:
      "Discuss Reverse Osmosis desalination (brine disposal/energy cost), atmospheric water generation (humidity/power limits), and decentralized wastewater recycling/greywater membrane bioreactors.",
  },
  {
    id: "upsc-mains-2024-gs3-16",
    examId: "upsc",
    year: 2024,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Science & Tech",
    question:
      "What are asteroids? How real is the threat of them causing extinction of life? What strategies have been developed to prevent such a catastrophe?",
    approachHint:
      "Define Near-Earth Objects (NEOs), Torino/Palermo scales, Chicxulub precedent, kinetic impactor (NASA DART), gravity tractor, and planetary defense tracking.",
  },
  {
    id: "upsc-mains-2024-gs3-17",
    examId: "upsc",
    year: 2024,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Disaster Management",
    question:
      "What is disaster resilience? How is it determined? Describe various elements of a resilience framework. Also mention the global targets of Sendai Framework for Disaster Risk Reduction (2015–2030).",
    approachHint:
      "Explain absorptive/adaptive/transformative capacity, hazard-exposure-vulnerability mapping, early warning, and Sendai's 7 global targets (mortality, affected people, economic loss, critical infra).",
  },
  {
    id: "upsc-mains-2024-gs3-18",
    examId: "upsc",
    year: 2024,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Disaster Management",
    question:
      "Flooding in urban areas is an emerging climate-induced disaster. Discuss the causes of this disaster. Mention the features of two such major floods in the last two decades in India. Describe the policies and frameworks in India that aim at tackling such floods.",
    approachHint:
      "Cover concretization, wetland encroachment, choked storm drains, extreme rainfall; cite Mumbai (2005) & Chennai (2015); cite NDMA Urban Flood Guidelines & Sponge Cities.",
  },
  {
    id: "upsc-mains-2024-gs3-19",
    examId: "upsc",
    year: 2024,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Internal Security",
    question:
      "India has a long and troubled border with China and Pakistan, fraught with contentious issues. Examine the conflicting issues and security challenges along the border. Also give out the development being undertaken in these areas under the Border Area Development Programme (BADP) and Border Infrastructure and Management (BIM) Scheme.",
    approachHint:
      "Contrast LAC infrastructure/incursions with LoC cross-border terrorism/infiltration; detail BADP Vibrant Villages, BRO roads/tunnels, and CIBMS smart fencing.",
  },
  {
    id: "upsc-mains-2024-gs3-20",
    examId: "upsc",
    year: 2024,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Internal Security",
    question:
      "Social media and encrypting messaging services pose a serious security challenge. What measures have been adopted at various levels to address the security implications of social media? Also suggest any other remedies to address the problem.",
    approachHint:
      "Discuss radicalization, misinformation, end-to-end encryption traceability debates, IT Rules 2021, I4C/CERT-In, and balanced privacy-preserving lawful interception.",
  },
  {
    id: "upsc-mains-2024-gs4-1",
    examId: "upsc",
    year: 2024,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Ethics & Integrity",
    question:
      "The application of Artificial Intelligence as a dependable source of input for administrative rational decision-making is a debatable issue. Critically examine the statement from the ethical point of view.",
    approachHint:
      "Discuss algorithmic bias, black-box opacity, accountability vacuum, privacy vs efficiency, and human-in-the-loop ethical governance.",
  },
  {
    id: "upsc-mains-2024-gs4-2",
    examId: "upsc",
    year: 2024,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Ethics & Integrity",
    question:
      "\"Ethics encompasses several key dimensions that are crucial in guiding individuals and organizations towards morally responsible behaviour.\" Explain the key dimensions of ethics that influence human actions. Discuss how these dimensions shape ethical decision-making in the professional context.",
    approachHint:
      "Cover meta-ethics, normative (virtue, deontology, utilitarianism), and applied/professional ethics in workplace integrity.",
  },
  {
    id: "upsc-mains-2024-gs4-3a",
    examId: "upsc",
    year: 2024,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Ethics & Thinkers",
    question:
      "\"Learn everything that is good from others, but bring it in, and in your own way absorb it, do not become others.\" — Swami Vivekananda. What does this quotation convey to you in the present context?",
    approachHint:
      "Discuss selective learning without losing cultural/moral identity, indigenizing global best practices in governance/tech while preserving constitutional & ethical roots.",
  },
  {
    id: "upsc-mains-2024-gs4-3b",
    examId: "upsc",
    year: 2024,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Ethics & Thinkers",
    question:
      "\"Faith is of no avail in the absence of strength. Faith and strength, both are essential to accomplish any great work.\" — Sardar Patel. What does this quotation convey to you in the present context?",
    approachHint:
      "Connect moral conviction (faith in constitutional values) with institutional/execution capacity (strength) in public administration and nation-building.",
  },
  {
    id: "upsc-mains-2024-gs4-3c",
    examId: "upsc",
    year: 2024,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Ethics & Thinkers",
    question:
      "\"In law, a man is guilty when he violates the rights of others. In ethics, he is guilty if he only thinks of doing so.\" — Immanuel Kant. What does this quotation convey to you in the present context?",
    approachHint:
      "Contrast external legal compliance with internal moral intent (Kant's goodwill & categorical imperative), highlighting probity beyond mere loophole-avoidance.",
  },
  {
    id: "upsc-mains-2024-gs4-4a",
    examId: "upsc",
    year: 2024,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Justice & Governance",
    question:
      "\"The concept of Just and Unjust is contextual. What was just a year back, may turn out to be unjust in today's context. Changing context should be constantly under scrutiny to prevent miscarriage of justice.\" Examine the above statement with suitable examples.",
    approachHint:
      "Discuss evolving social/constitutional morality (e.g., privacy, Section 377/497, environmental justice, outdated colonial laws replaced by BNS/BNSS).",
  },
  {
    id: "upsc-mains-2024-gs4-4b",
    examId: "upsc",
    year: 2024,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Justice & Governance",
    question:
      "Mindless addition to form, ignoring substance of the matter, results in rendering injustice. Examine the statement.",
    approachHint:
      "Critique bureaucratic red-tapism and rigid proceduralism (e.g., denying welfare over minor Aadhaar/document mismatches) vs substantive justice and empathy.",
  },
  {
    id: "upsc-mains-2024-gs4-5a",
    examId: "upsc",
    year: 2024,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Probity in Governance",
    question:
      "The 'Code of Conduct' and 'Code of Ethics' are the sources of guidance in public administration. There is code of conduct already in operation, whereas code of ethics is not yet put in place. Suggest a suitable model for code of ethics to maintain integrity, probity and transparency in governance.",
    approachHint:
      "Distinguish rule-based Code of Conduct from value-based Code of Ethics (2nd ARC recommendations, Nolan Principles, conflict-of-interest declarations, whistleblower safeguards).",
  },
  {
    id: "upsc-mains-2024-gs4-5b",
    examId: "upsc",
    year: 2024,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Probity in Governance",
    question:
      "The soul of the new law, Bharatiya Nyaya Sanhita (BNS) is Justice, Equality and Impartiality based on Indian culture and ethos. Discuss this in the light of major shift from a doctrine of punishment to justice in the present judicial system.",
    approachHint:
      "Highlight shift from colonial retributive IPC to victim-centric Nyaya, community service, speedy digital trials, and gender-neutral/equal-protection provisions.",
  },
  {
    id: "upsc-mains-2024-gs4-6a",
    examId: "upsc",
    year: 2024,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Gender & Public Service",
    question:
      "\"In Indian culture and value system, an equal opportunity has been provided irrespective of gender identity. The number of women in public service has been steadily increasing over the years.\" Examine the gender-specific challenges faced by female public servants and suggest suitable measures to increase their efficiency in discharging their duties and maintaining high standards of probity.",
    approachHint:
      "Address work-life/caregiving burden, patriarchal attitudes, safety in field postings, mentorship, creche/support facilities, and POSH enforcement.",
  },
  {
    id: "upsc-mains-2024-gs4-6b",
    examId: "upsc",
    year: 2024,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Environmental Ethics",
    question:
      "What are the main tenets of environmental ethics? How can capacity building of civil servants help in better implementation of developmental projects without harming the environment?",
    approachHint:
      "Cover intergenerational equity, ecocentrism vs anthropocentrism, precautionary principle, and civil servant training in EIA/green accounting/sustainable procurement.",
  },
  {
    id: "upsc-mains-2024-gs4-7",
    examId: "upsc",
    year: 2024,
    paper: "GS-IV",
    marks: 20,
    wordLimit: 250,
    topic: "Case Study • Corporate & Environmental Ethics",
    question:
      "Case Study: As CEO and majority shareholder of ABC Incorporated, rapid scaling of energy-intensive AI data centers caused a 48% spike in greenhouse gas emissions, prompting regulatory/activist backlash and threatened boycotts. (a) What are the ethical issues involved? (b) What logical and ethical arguments justify the company's necessity? (c) What measures will you adopt to balance AI innovation with environmental sustainability?",
    approachHint:
      "Identify profit vs planetary stewardship, intergenerational equity, greenwashing risk; propose renewable PPAs, liquid cooling, carbon disclosure, and energy-efficient AI models.",
  },
  {
    id: "upsc-mains-2024-gs4-8",
    examId: "upsc",
    year: 2024,
    paper: "GS-IV",
    marks: 20,
    wordLimit: 250,
    topic: "Case Study • Security & Radicalization",
    question:
      "Case Study: As DGP of a state facing high graduate unemployment and online terrorist recruitment of vulnerable youth: (a) Evaluate options to counter online radicalization; (b) Suggest systemic, institutional, and legal measures to prevent penetration; (c) Outline an action plan for human, cyber, and shared intelligence.",
    approachHint:
      "Balance security with civil liberties; combine cyber-cell counter-narratives, community/family engagement, skill/employment linkage, and multi-agency intel sharing.",
  },
  {
    id: "upsc-mains-2024-gs4-9",
    examId: "upsc",
    year: 2024,
    paper: "GS-IV",
    marks: 20,
    wordLimit: 250,
    topic: "Case Study • Crisis Leadership",
    question:
      "Case Study: As SP (Special Operations) in an LWE-affected district, after capturing top insurgents, 500 agitated local tribal women surround your team demanding their release while communication lines are down. Analyze your options to resolve the standoff without civilian casualties while upholding the rule of law.",
    approachHint:
      "Apply minimum-force doctrine, de-escalation via local dialogue/female officers, protecting detainees and troops, and long-term hearts-and-minds trust building.",
  },
  {
    id: "upsc-mains-2024-gs4-10",
    examId: "upsc",
    year: 2024,
    paper: "GS-IV",
    marks: 20,
    wordLimit: 250,
    topic: "Case Study • Conflict of Interest",
    question:
      "Case Study: As Senior Manager heading medical equipment procurement for a private hospital chain, your struggling brother's reputed firm applies. Management supports discretion without L1 compulsion, but awarding him risks nepotism allegations. (a) What should be your course of action? (b) How do you ethically justify it? (c) How does vested personal interest compromise medical/administrative ethics?",
    approachHint:
      "Disclose conflict immediately, recuse from evaluation committee, ensure blind/independent technical-commercial vetting, and uphold fiduciary trust & impartiality.",
  },
  {
    id: "upsc-mains-2024-gs4-11",
    examId: "upsc",
    year: 2024,
    paper: "GS-IV",
    marks: 20,
    wordLimit: 250,
    topic: "Case Study • Resource & Administrative Dilemma",
    question:
      "Case Study: During a severe heatwave and acute drinking-water crisis, as District Collector you enforce strict anti-groundwater exploitation drives penalizing farmers pumping water for irrigation, leading to farmer protests. Balance drinking-water survival rights with agrarian livelihoods.",
    approachHint:
      "Prioritize Article 21 drinking water while offering empathetic relief—subsidized drought compensation, micro-irrigation, community water sharing, and transparent dialogue.",
  },
  {
    id: "upsc-mains-2024-gs4-12",
    examId: "upsc",
    year: 2024,
    paper: "GS-IV",
    marks: 20,
    wordLimit: 250,
    topic: "Case Study • Bio-ethics & Clinical Trials",
    question:
      "Case Study: As lead scientist racing to develop a viral treatment under commercial pressure, colleagues propose omitting adverse trial data, bypassing informed consent, and using rival patented compounds. (a) What would you do? (b) Examine options via ethical theories; (c) How do data and drug ethics safeguard humanity?",
    approachHint:
      "Reject falsification & consent shortcuts (Kant's deontology, non-maleficence, Declaration of Helsinki); escalate to ethics board/regulators and pursue lawful licensing.",
  },
  // ── UPSC CSE Mains 2024: Essay (All 8 Topics) ───────────────────────────────
  {
    id: "upsc-mains-2024-essay-1",
    examId: "upsc",
    year: 2024,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section A • Environment & Civilization",
    question: "Forests precede civilizations and deserts follow them.",
    approachHint:
      "Explore ecological foundations of early river-valley civilizations (Indus, Mesopotamia), deforestation-driven collapse, modern climate overshoot, and sustainable reforestation.",
  },
  {
    id: "upsc-mains-2024-essay-2",
    examId: "upsc",
    year: 2024,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section A • Knowledge & Geopolitics",
    question: "The empires of the future will be the empires of the mind.",
    approachHint:
      "Trace the shift from territorial/industrial power to AI, R&D, semiconductors, education, soft power, and intellectual capital (Churchill's quote in modern context).",
  },
  {
    id: "upsc-mains-2024-essay-3",
    examId: "upsc",
    year: 2024,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section A • Philosophy",
    question: "There is no path to happiness; Happiness is the path.",
    approachHint:
      "Contrast hedonic/goal-obsessed chasing with eudaimonia, Nishkama Karma, mindfulness, process-oriented fulfilment, and societal well-being beyond GDP.",
  },
  {
    id: "upsc-mains-2024-essay-4",
    examId: "upsc",
    year: 2024,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section A • Science & Rationality",
    question: "The doubter is a true man of science.",
    approachHint:
      "Examine scientific temper (Article 51A(h)), Popper's falsifiability, Galileo/Descartes methodical doubt, peer review, and distinguishing constructive skepticism from cynicism.",
  },
  {
    id: "upsc-mains-2024-essay-5",
    examId: "upsc",
    year: 2024,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section B • Society & Youth",
    question:
      "Social media is triggering 'Fear of Missing Out' (FOMO) amongst the youth, precipitating depression and loneliness.",
    approachHint:
      "Analyze algorithmic comparison loops, curated highlight reels vs real life, mental health impacts, digital detox, and healthy community/offline anchors.",
  },
  {
    id: "upsc-mains-2024-essay-6",
    examId: "upsc",
    year: 2024,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section B • Ethics & Power",
    question:
      "Nearly all men can stand adversity, but to test the character, give him power.",
    approachHint:
      "Discuss Lord Acton's dictum, constitutional checks & balances, administrative humility vs hubris, and historical/civic leaders who used power with restraint.",
  },
  {
    id: "upsc-mains-2024-essay-7",
    examId: "upsc",
    year: 2024,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section B • Ideas & Innovation",
    question: "All ideas having large consequences are always simple.",
    approachHint:
      "Illustrate with Satyagraha, UPI/Aadhaar digital public infrastructure, germ theory, universal adult franchise—and nuance when simple ideas require complex execution.",
  },
  {
    id: "upsc-mains-2024-essay-8",
    examId: "upsc",
    year: 2024,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section B • Decision Making",
    question: "The cost of being wrong is less than the cost of doing nothing.",
    approachHint:
      "Evaluate policy paralysis vs calculated risk-taking, climate inaction, startup/innovation agility, crisis response, and ethical safeguards against reckless action.",
  },
  {
    id: "upsc-mains-2023-gs1-1",
    examId: "upsc",
    year: 2023,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Geography & Society",
    question:
      "Why is the South-West Monsoon called 'Purvaiya' (easterly) in the Bhojpur region? How has this directional seasonal wind system influenced the cultural ethos of the region?",
    approachHint:
      "Explain Bay of Bengal branch deflection by the Himalayas into easterly winds across the Gangetic plains, and connect to agricultural rhythms, folk songs (Kajri, Biraha), and festivals.",
  },
  {
    id: "upsc-mains-2023-gs2-1",
    examId: "upsc",
    year: 2023,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Polity",
    question:
      "Discuss the role of Presiding Officers of State Legislatures in maintaining order and impartiality in conducting legislative business.",
    approachHint:
      "Cite Articles 178–181, Tenth Schedule (anti-defection) adjudication, Kihoto Hollohan judgment, casting vote, and reforms recommended by law commissions for neutral Speakership.",
  },
  {
    id: "upsc-mains-2023-essay-1",
    examId: "upsc",
    year: 2023,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Essay",
    question:
      "Thinking is like a game; it does not begin unless there is an opposite team.",
    approachHint:
      "Explore dialectics (thesis–antithesis–synthesis), scientific inquiry, democratic dissent, constitutional debates, and personal growth through constructive disagreement.",
  },

  // ── UPPCS Mains ─────────────────────────────────────────────────────────────
  {
    id: "uppcs-mains-2023-gs1-1",
    examId: "uppcs",
    year: 2023,
    paper: "GS-I",
    marks: 12,
    wordLimit: 200,
    topic: "History & Culture",
    question:
      "Evaluate the contribution of Uttar Pradesh in the Revolt of 1857 with special reference to Meerut, Kanpur, Lucknow, and Jhansi.",
    approachHint:
      "Detail the trigger at Meerut (May 10, 1857), Nana Sahib & Tatya Tope in Kanpur, Begum Hazrat Mahal in Awadh/Lucknow, and Rani Lakshmibai in Jhansi, plus aftermath on British administration.",
  },
  {
    id: "uppcs-mains-2023-gs2-1",
    examId: "uppcs",
    year: 2023,
    paper: "GS-II",
    marks: 12,
    wordLimit: 200,
    topic: "Governance & Polity",
    question:
      "Critically examine the functioning of Citizen Charters in India. Suggest measures to make public service delivery more accountable at the district level.",
    approachHint:
      "Highlight Sevottam model, lack of statutory backing, outdated charters, awareness gaps, and remedies like social audits, e-governance dashboards, and time-bound grievance redressal.",
  },

  // ── BPSC Mains ──────────────────────────────────────────────────────────────
  {
    id: "bpsc-mains-2023-gs1-1",
    examId: "bpsc",
    year: 2023,
    paper: "GS-I",
    marks: 38,
    wordLimit: 400,
    topic: "History & Culture",
    question:
      "Discuss the causes and significance of the Santhal Uprising (1855–56) and Birsa Munda Movement in the tribal history of Bihar.",
    approachHint:
      "Cover Damin-i-Koh, exploitation by dikus/zamindars, Sidhu-Kanhu leadership, Ulgulan under Birsa Munda, and resulting Chotanagpur Tenancy Act 1908.",
  },
  {
    id: "bpsc-mains-2023-gs2-1",
    examId: "bpsc",
    year: 2023,
    paper: "GS-II",
    marks: 38,
    wordLimit: 400,
    topic: "Economy & Bihar Special",
    question:
      "Analyse the key challenges of flood management in North Bihar and suggest sustainable measures combining structural and non-structural approaches.",
    approachHint:
      "Discuss Koshi/Gandak river dynamics, Nepal catchment siltation, embankment breaches, early warning systems, wetland restoration, and flood-resilient cropping.",
  },

  // ── Haryana PCS (HCS) Mains ─────────────────────────────────────────────────
  {
    id: "hcs-mains-2023-gs1-1",
    examId: "hcs",
    year: 2023,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Economy & Haryana Special",
    question:
      "Discuss the problem of depleting groundwater tables in Haryana and evaluate crop diversification initiatives such as Mera Pani Meri Virasat.",
    approachHint:
      "Explain paddy-wheat cycle stress on dark zones, MSP incentives, Direct Seeded Rice (DSR), micro-irrigation subsidies, and shifting toward pulses/maize/horticulture.",
  },

  // ── WBCS Mains ──────────────────────────────────────────────────────────────
  {
    id: "wbcs-mains-2023-gs1-1",
    examId: "wbcs",
    year: 2023,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "History & Culture",
    question:
      "Assess the role of the Bengal Renaissance in shaping modern social reform and nationalist consciousness in 19th-century India.",
    approachHint:
      "Cover Raja Rammohan Roy, Ishwar Chandra Vidyasagar, Young Bengal, Brahmo Samaj, vernacular press, women's education, and limits of urban bhadralok reach.",
  },

  // ── HPAS Mains ──────────────────────────────────────────────────────────────
  {
    id: "hpas-mains-2023-gs1-1",
    examId: "hpas",
    year: 2023,
    paper: "GS-I",
    marks: 12,
    wordLimit: 200,
    topic: "Environment & HP Special",
    question:
      "Examine the vulnerability of Himachal Pradesh to cloudbursts, landslides, and flash floods. Suggest sustainable Himalayan infrastructure planning measures.",
    approachHint:
      "Discuss fragile Himalayan geology, unregulated road widening/hydropower, slope stability audits, carrying-capacity studies, and community-based early warning systems.",
  },
];
