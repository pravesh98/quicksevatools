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
    latestCycle: "Updated for 2024–25 Cycle",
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
    latestCycle: "Updated for 2024–25 Cycle",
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
    latestCycle: "Updated for 69th–70th CCE",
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
    latestCycle: "Updated for Latest HCS Cycle",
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
    latestCycle: "Updated for Latest WBCS Cycle",
    description:
      "Topic-wise & year-wise West Bengal PCS (WBCS) Prelims Previous Year Questions covering Indian National Movement, Polity, Geography, Economy, and West Bengal Special.",
  },
  {
    id: "hpas",
    shortName: "HPAS (HP PCS)",
    fullName: "HPPSC Himachal Pradesh Administrative Service Prelims",
    commission: "Himachal Pradesh Public Service Commission",
    officialPortal: "https://hppsc.hp.gov.in",
    officialPapersUrl: "https://hppsc.hp.gov.in/",
    latestCycle: "Updated for Latest HPAS Cycle",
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
