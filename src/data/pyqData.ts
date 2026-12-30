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
  // UPSC CSE 2025 Prelims GS Paper-I (100/100)
  {
    id: "upsc-2025-gs1-1",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Economy",
    question: "With reference to investments, consider the following: I. Bonds II. Hedge Funds III. Stocks IV. Venture Capital How many of the above are treated as Alternative Investment Funds?",
    options: ["Only one", "Only two", "Only three", "All the four"],
    answerIndex: 1,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q1). Correct option: (b).",
  },
  {
    id: "upsc-2025-gs1-2",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Economy",
    question: "Which of the following are the sources of income for the Reserve Bank of India? 1. Buying and selling Government bonds II. Buying and selling foreign currency III. Pension fund management IV. Lending to private companies V. Printing and distributing currency notes Select the correct answer using the code given below.",
    options: ["I and II only", "II, III and IV", "I, III, IV and V", "I, II and V"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q2). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-3",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Economy",
    question: "With reference to Government the the of consider India, following information Some of its Organization It works functions under 1. Directorate of Enforcement Internal Enforcement of the Security Fugitive Division-1, Economic Ministry of Offenders Home Affairs Act, 2018 II. Directorate of Enforces the Department Revenue Provisions of of Revenue, Intelligence the Customs Ministry of Act, 1962 Finance III. Directorate Carrying out Department General of big data of Revenue, Systems analytics to Ministry of assist tax and Data Finance officers for Management better policy and nabbing tax evaders In how many of the above rows is the information correctly matched?",
    options: ["Only one", "Only two", "All the three", "None"],
    answerIndex: 1,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q3). Correct option: (b).",
  },
  {
    id: "upsc-2025-gs1-4",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Economy",
    question: "Consider the following statements: Reserve India Bank of 1. The mandates all the listed companies in India to submit a Business Responsibility and Sustainability Report (BRSR). II. In India, a company submitting a BRR makes disclosures in the report that are largely non-financial in nature. Which of the statements given above is /are correct?",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answerIndex: 1,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q4). Correct option: (b).",
  },
  {
    id: "upsc-2025-gs1-5",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Economy",
    question: "Consider the following statements : Statement I In India, income from allied agricultural activities like poultry farming and wool rearing in rural areas is exempted from any tax. Statement II: In India, rural agricultural land is not considered a capital asset under the provisions of the Income-tax Act, 1961. Which one of the following is correct in respect of the above statements?",
    options: ["Both Statement I and Statement I Statement II are correct and explains Statement I", "Both Statement I and Statement II are correct but Statement II does not explain Statement I I is correct but Statement", "Statement II is not correct", "Statement I is not correct but Statement II is correct"],
    answerIndex: 3,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q5). Correct option: (d).",
  },
  {
    id: "upsc-2025-gs1-6",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Indian Polity",
    question: "Consider the following statements : 1. India has joined the Minerals Security Partnership as a member. II. India is a resource-rich country in all the 30 critical minerals that it has identified. III. The Parliament in 2023 has amended the Mines and Minerals (Development and Regulation) Act, 1957 empowering the Central Government to exclusively auction mining lease and composite license for certain critical minerals. Which of the statements given above are correct?",
    options: ["I and II only", "II and III only", "I and III only", "I, II and III"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q6). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-7",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Economy",
    question: "Consider the following statements: Statement I : As regards returns from an investment in a company, generally, bondholders are considered to be relativelv at lower risk than stockholders. Statement II: Bondholders are lenders to a company whereas stockholders are its owners. Statement III For repayment purpose, bondholders are prioritized over stockholders by a company. Which one of the following is correct in respect of the above statements?",
    options: ["Both Statement II and Statement III are correct and both of them explain Statement I", "Both Statement I and Statement II I are correct and Statement explains Statement II", "Only one of the Statements II and III is correct and that explains Statement I", "Neither Statement II nor Statement III is correct"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q7). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-8",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Consider the following statements : I. India accounts for a very large portion of all equity option contracts traded globally thus exhibiting a great boom. II. India's stock market has grown rapidly in the recent past even overtaking Hong Kong's at some point of time. There is no regulatory body either to warn the small investors about the risks of options trading or to act on unregistered financial advisors in this regard. Which of the statements given above are correct?",
    options: ["I and II only", "II and III only", "I and III only", "I, II and III"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q8). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-9",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Environment & Ecology",
    question: "Consider the following statements : Statement I: Circular economy reduces the emissions of greenhouse gases. Statement II: Circular economy reduces the use of raw materials as inputs. Statement III: Circular economy reduces wastage in the production process. Which one of the following is correct in respect of the above statements?",
    options: ["Both Statement II and Statement III are correct and both of them explain Statement I", "Both Statement II and Statement III are correct but only one of them explains Statement I Only one of the Statements II", "and III is correct and that explains Statement I", "Neither Statement II nor Statement III is correct"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q9). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-10",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Economy",
    question: "Consider the following statements : I. Capital receipts create a liability or cause a reduction in the assets of the Government. II. Borrowings and disinvestment are capital receipts. III. Interest received on loans creates a liability of the Government. Which of the statements given above are correct?",
    options: ["I and II only", "II and III only", "I and III only", "I, II and III"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q10). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-11",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Consider the following statements about Raja Ram Mohan Rov : I. He possessed great love and respect for the traditional philosophical systems of the East. II. He desired his countrymen to accept the rational and scientific approach and the principle of human dignity and social equality of all men and women. Which of the statements given above is /are correct?",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q11). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-12",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Indian Polity",
    question: "Consider the following subjects with regard to Non-Cooperation Programme: I. Boycott of law-courts and foreign cloth II. Observance of strict non-violence III. Retention of titles and honours without using them in public IV. Establishment of Panchayats for settling disputes How many of the above were parts of Non-Cooperation Programme?",
    options: ["Only one", "Only two", "Only three", "All the four"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q12). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-13",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "The irrigation device called 'Araghatta' was",
    options: ["a water bag made of leather pulled over a pulley", "a large wheel with earthen pots tied to the outer ends of its spokes", "a larger earthen pot driven by bullocks", "a large water bucket pulled up by rope directly by hand"],
    answerIndex: 1,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q13). Correct option: (b).",
  },
  {
    id: "upsc-2025-gs1-14",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Who among the following rulers in ancient India had assumed the titles 'Mattavilasa', Vichitrachitta' and 'Gunabhara?",
    options: ["Mahendravarman I", "Simhavishnu", "Narasimhavarman I", "Simhavarman"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q14). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-15",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Fa-hien (Faxian), the Chinese pilgrim, travelled to India during the reign of",
    options: ["Samudragupta", "Chandragupta II", "Kumaragupta I", "Skandagupta"],
    answerIndex: 1,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q15). Correct option: (b).",
  },
  {
    id: "upsc-2025-gs1-16",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Who among the following led a successful military campaign against the kingdom of Srivijaya, the powerful maritime State, which ruled the Malay Peninsula, Sumatra, Java and the neighbouring islands?",
    options: [". Amoghavarsha (Rashtrakuta)", "Prataparudra (Kakatiya)", "Rajendra I (Chola)", "Vishnuvardhana (Hoysala) India"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q16). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-17",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Geography",
    question: "With reference to ancient (600-322 BC), consider the following pairs Territorial River flowing in the region region Godavari 1. Asmaka Vipas II. Kamboja Mahanadi III. Avanti Saravu IV. Kosala How many of the pairs given above are correctiv matched?",
    options: ["Only one", "Onlv two", "Only three", "All the four"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q17). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-18",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "The first Gandharva Mahavidyalaya, a music training school, was set up in 1901 by Vishnu Digambar Paluskar in",
    options: ["Delhi", "Gwalior", "Uijain", "Lahore"],
    answerIndex: 3,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q18). Correct option: (d).",
  },
  {
    id: "upsc-2025-gs1-19",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Economy",
    question: "Ashokan inscriptions suggest that the 'Pradeshika', Rajuka' and Yukta' were important officers at the",
    options: ["village-level administration", "district-level administration", "provincial administration", "level of the central administration"],
    answerIndex: 1,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q19). Correct option: (b).",
  },
  {
    id: "upsc-2025-gs1-20",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Economy",
    question: "Consider the following statements in respect of the Non-Cooperation Movement the I. The Congress declared attainment of 'Swaraj' by all legitimate and peaceful means to be its obiective. It was to be implemented in stages II. with civil disobedience and nonpayment of taxes for the next stage only if 'Swaraj' did not come within a year and the Government resorted to repression. Which of the statements given above is /are correct?",
    options: ["I only", "II only", "Both I and II", "Neither I nor II g"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q20). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-21",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Economy",
    question: "Consider the following countries : 1. Austria II. Bulgaria III. Croatia IV. Serbia V. Sweden VI. North Macedonia How many of the above are members of the North Atlantic Treaty Organization?",
    options: ["Only three", "Only four", "Only five", "All the six"],
    answerIndex: 1,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q21). Correct option: (b).",
  },
  {
    id: "upsc-2025-gs1-22",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Geography",
    question: "Consider the following countries : II. Brazil I. Bolivia III. Colombia IV. Ecuador VI. Venezuela V. Paraguay Andes mountains pass through how many of the above countries?",
    options: ["Only two", "Only three", "Only four", "Only five"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q22). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-23",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Geography",
    question: "Consider the following water bodies : I. Lake Tanganyika II. Lake Tonl\u00e9 Sap III. Patos Lagoon Through how many of them does the equator pass?",
    options: ["Only one", "Only two", "All the three", "None"],
    answerIndex: 3,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q23). Correct option: (d).",
  },
  {
    id: "upsc-2025-gs1-24",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Economy",
    question: "Consider the following statements about turmeric during the year 2022-23 : India is the largest producer and I. exporter of turmeric in the world. More than 30 varieties of turmeric II. are grown in India. III. Maharashtra, Telangana, Karnataka and Tamil Nadu are major turmeric producing States in India. Which of the statements given above are correct?",
    options: ["I and II only", "III and III only", "I and III only", "I, II and III"],
    answerIndex: 3,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q24). Correct option: (d).",
  },
  {
    id: "upsc-2025-gs1-25",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Geography",
    question: "Which of the following are the evidences of the phenomenon of continental drift? The belt of ancient rocks from I. Brazil coast matches with those from Western Africa. The gold deposits of Ghana are II. derived from the Brazil plateau when the two continents lay side by side. III. The Gondwana system of sediments from India is known to have its counterparts in six different landmasses of the Southern Hemisphere. Select the correct answer using the code given below.",
    options: ["I and III only", "I and II only", "I, II and III", "II and III only"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q25). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-26",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Geography",
    question: "Consider the following statements : Statement I : The amount of dust particles in the atmosphere is more in subtropical and temperate areas than in equatorial and polar regions. Statement II: Subtropical and temperate areas have less dry winds. Which one of the following is correct in respect of the above statements?",
    options: ["Both Statement I and Statement II II are correct and Statement explains Statement I", "Both Statement I and Statement II are correct but Statement II does not explain Statement I 1 is correct but", "Statement Statement II is not correct", "Statement I is not correct but Statement II is correct"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q26). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-27",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Geography",
    question: "Consider the following statements : Statement I : In January, in the Northern Hemisphere, the isotherms bend equatorward while crossing the landmasses, and poleward while crossing the oceans. Statement II : In January, the air over the oceans is warmer than that over the landmasses in the Northern Hemisphere. Which one of the following is correct in respect of the above statements?",
    options: ["Both Statement I and Statement II are correct and Statement II explains Statement I", "Both Statement I and Statement II are correct but Statement II does not explain Statement I I is correct but", "Statement Statement II is not correct", "Statement I is not correct but Statement II is correct"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q27). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-28",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Consider the following statements : Statement I : In the context of effect of water on rocks, chalk is known as a very permeable rock whereas clay is known as quite an impermeable or least permeable rock. Statement II : Chalk is porous and hence can absorb water. Statement III : Clay is not at all porous. Which one of the following is correct in respect of the above statements?",
    options: ["Both Statement II and Statement III are correct and both of them explain Statement I", "Both Statement II and Statement III are correct but only one of them explains Statement I", "Only one of the Statements II and III is correct and that explains Statement I", "Neither Statement II nor Statement III is correct"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q28). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-29",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Economy",
    question: "Consider the following statements : atmosphere, Without the I. temperature would be well below freezing point everywhere on the Earth's surface. II. Heat absorbed and trapped by the atmosphere maintains our planet's average temperature. III. Atmosphere's gases, like carbon dioxide, are particularly good at absorbing and trapping radiation. Which of the statements given above are correct?",
    options: ["I and III only", "I and II only", "I, II and III", "II and III only"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q29). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-30",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Economy",
    question: "Consider the following statements about the Rashtriya Gokul Mission : 1. It is important for the upliftment of rural poor as majority of low producing indigenous animals are with small and marginal farmers and landless labourers. II. It was initiated to promote indigenous cattle and buffalo rearing and conservation in a scientific and holistic manner. Which of the statements given above is/are correct?",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q30). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-31",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Environment & Ecology",
    question: "Consider the following statements : Statement I : \u2022carbon Studies indicate that dioxide emissions from cement industry account for more than 5% of global carbon emissions. Statement II : Silica-bearing clay is mixed with limestone while manufacturing cement. Statement III: Limestone is converted into lime during clinker production for cement manufacturing. Which one of the following is correct in respect of the above statements?",
    options: ["Both Statement II and Statement III are correct and both of them explain Statement I", "Both Statement II and Statement III are correct but only one of them explains Statement I", "Only one of the Statements II and III is correct and that explains Statement I", "Neither Statement II nor Statement III is correct"],
    answerIndex: 1,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q31). Correct option: (b).",
  },
  {
    id: "upsc-2025-gs1-32",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Environment & Ecology",
    question: "Consider the following statements: Statement I: At the 28th United Nations Climate Change Conference (COP28), India refrained from signing the Declaration on Climate and Health'. Statement II: The COP28 Declaration on Climate and Health is a binding declaration; and if signed, it becomes mandatory to decarbonize health sector. Statement III: If India's health sector is decarbonized, the resilience of its health-care system may be compromised. Which one of the following is correct in respect of the above statements?",
    options: ["Both Statement II and Statement III are correct and both of them explain Statement I", "Both Statement II and Statement III are correct but only one of them explains Statement I", "Only one of the Statements II and III is correct and that explains Statement I", "Neither Statement II nor Statement III is correct"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q32). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-33",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Geography",
    question: "Consider the following statements : Statement I : Scientific studies suggest that a shift is taking place in the Earth's rotation and axis. Statement II: Solar flares and associated coronal mass ejections bombarded the Earth's outermost atmosphere with tremendous amount of energy. Statement III: As the Earth's polar ice melts, the water tends to move towards the equator. Which one of the following is correct in respect of the above statements?",
    options: ["Both Statement II and Statement III are correct and both of them explain Statement I", "Both Statement II and Statement III are correct but only one of them explains Statement I", "Only one of the Statements II and III is correct and that explains Statement I", "Neither Statement II nor Statement III is correct"],
    answerIndex: 1,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q33). Correct option: (b).",
  },
  {
    id: "upsc-2025-gs1-34",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Indian Polity",
    question: "Consider the following statements: Statement I : Article 6 of the Paris Agreement on climate change is frequently discussed in global discussions on sustainable development and climate change. Statement II : Article 6 of the Paris Agreement on climate change sets out the principles of carbon markets. Statement III: Article 6 of the Paris Agreement on climate change intends to promote inter-country non-market strategies to reach their climate targets. Which one of the following is correct in respect of the above statements?",
    options: ["Both Statement II and Statement III are correct and both of them explain Statement I", "Both Statement II and Statement III are correct but only one of them explains Statement I", "Only one of the Statements II and III is correct and that explains Statement I", "Neither Statement II nor Statement III is correct"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q34). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-35",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Economy",
    question: "Which one of the following launched the 'Nature Solutions Finance Hub for Asia and the Pacific? Development Bank",
    options: ["The Asian (ADB)", "The Asian Infrastructure Investment Bank (AIIB)", "The New Development Bank (NDB)", "The International Bank for Reconstruction and Development (IBRD)"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q35). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-36",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Environment & Ecology",
    question: "With reference to Direct Air Capture', an emerging technology, which of the following statements is/are correct? 1. It can be used as a way of carbon sequestration. It can be a valuable approach for II. plastic production and in food processing. III. In aviation, it can be a source of carbon for combining with hydrogen to create synthetic low-carbon fuel. Select the correct answer using the code given below.",
    options: ["I and II only", "III only", "I, II and III", "None of the above statements is correct tarantula (Gooty"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q36). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-37",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Environment & Ecology",
    question: "Regarding Peacock tarantula), consider the following statements It is an omnivorous crustacean. I. Its natural habitat in India is only 11. limited to some forest areas. III. In its natural habitat, it is an arboreal species. Which of the statements given above is /are correct?",
    options: ["I only", "I and III", "II only", "II and III"],
    answerIndex: 3,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q37). Correct option: (d).",
  },
  {
    id: "upsc-2025-gs1-38",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Environment & Ecology",
    question: "Consider the following statements : 1. Carbon dioxide (CO,) emissions in India are less than 05 t CO2/ capita. II. In terms of CO, emissions from India ranks fuel combustion, second in Asia-Pacific region. III. Electricity and heat producers are the largest sources of cOz emissions in India. Which of the statements given above is /are correct?",
    options: ["I and III only", "II only", "II and III only", "I, II and III"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q38). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-39",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Consider the following pairs: Description Plant Woody shrub Cassava I. :Herb with II. Ginger pseudostem Herbaceous III. Malabar spinach climber Annual shrub IV. Mint Woody shrub V. Papaya How many of the above pairs are correctly matched?",
    options: ["Only two", "Only three", "Only four", "All the five"],
    answerIndex: 1,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q39). Correct option: (b).",
  },
  {
    id: "upsc-2025-gs1-40",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Environment & Ecology",
    question: "With reference to the planet Earth, consider the following statements Rain forests produce more oxygen I. than that produced by oceans. Marine phytoplankton and photoIl. synthetic bacteria produce about 50% of world's oxygen. water III. Well-oxygenated surface contains several folds higher oxygen than that in atmospheric air. Which of the statements given above is/are correct?",
    options: ["I and II", "II only", "I and Ill", "None of the above statements is correct"],
    answerIndex: 1,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q40). Correct option: (b).",
  },
  {
    id: "upsc-2025-gs1-41",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Science & Tech",
    question: "Consider the following types of vehicles : 1. Full battery electric vehicles II. Hydrogen fuel cell vehicles III. Fuel cell-electric hybrid vehicles How many of the above are considered as alternative powertrain vehicles?",
    options: ["Only one", "Only two", "All the three", "None"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q41). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-42",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "With reference to Unmanned Aerial Vehicles (UAVs), consider the following statements 1. All types of UAVs can do vertical landing. All types of UAVs can do automated II. hovering. III. All types of UAVs can use battery only as a source of power supply. How many of the statements given above are correct?",
    options: ["Only one", "Only two", "All the three", "None"],
    answerIndex: 3,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q42). Correct option: (d).",
  },
  {
    id: "upsc-2025-gs1-43",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "In the context of electric vehicle batteries, consider the following elements 1. Cobalt II. Graphite III. Lithium IV. Nickel How many of the above usually make up battery cathodes?",
    options: ["Only one", "Only two", "Only three", "All the four"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q43). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-44",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Consider the following : 1. Cigarette butts II. Eyeglass lenses III. Car tyres How many of them contain plastic?",
    options: ["Only one", "Only two", "All the three", "None"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q44). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-45",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Consider the following substances : 1. Ethanol II. Nitroglycerine III. Urea Coal gasification technology can be used in the production of how many of them?",
    options: ["Only one", "Only two", "All the three", "None"],
    answerIndex: 1,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q45). Correct option: (b).",
  },
  {
    id: "upsc-2025-gs1-46",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Science & Tech",
    question: "What is the common characteristic of the chemical substances generally known as CL-20, HMX and LLM-105, which are sometimes talked about in media?",
    options: ["These are alternatives to hydrofluorocarbon refrigerants", "These are explosives in military weapons", "These are high-energy fuels for cruise missiles fuels for rocket", "These are propulsion"],
    answerIndex: 1,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q46). Correct option: (b).",
  },
  {
    id: "upsc-2025-gs1-47",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Science & Tech",
    question: "Consider the following statements It is expected that Majorana 1 chip I. will enable quantum computing. chip has been Majorana II. Web Amazon introduced by Services (AWS). III. Deep learning is a subset of machine learning. Which of the statements given above are correct?",
    options: ["I and II only", "II and III only", "I and III only", "I, II and III"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q47). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-48",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Science & Tech",
    question: "With reference to monoclonal antibodies, often mentioned in news, consider the following statements: 1. They are man-made proteins. II. They stimulate immunological function due to their ability to bind to specific antigens. III. They are used in treating viral infections like that of Nipah virus. Which of the statements given above are correct?",
    options: ["I and II only", "II and III only", "I and III only", "I, II and III"],
    answerIndex: 3,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q48). Correct option: (d).",
  },
  {
    id: "upsc-2025-gs1-49",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Geography",
    question: "Consider the following statements : 1. No virus can survive in ocean waters. II. No virus can infect bacteria. III. No virus can change the cellular transcriptional activity in host cells. How many of the statements given above are correct?",
    options: ["Only one", "Only two", "All the three", "None"],
    answerIndex: 3,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q49). Correct option: (d).",
  },
  {
    id: "upsc-2025-gs1-50",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Economy",
    question: "Consider the following statements : Statement I: Activated carbon is a good and an attractive tool to remove pollutants from effluent streams and to remediate contaminants from various industries. Statement II: Activated carbon exhibits a large surface area and a strong potential for adsorbing heavy metals. Statement III: Activated carbon can be easily synthesized from environmental wastes with high carbon content. Which one of the following is correct in respect of the above statements?",
    options: ["Both Statement II and Statement III are correct and both of them explain Statement I", "Both Statement II and Statement III are correct but only one of them explains Statement I", "Only one of the Statements II and I is correct and that explains Statement I", "Neither Statement II nor Statement III is correct"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q50). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-51",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Indian Polity",
    question: "With reference to the Indian polity, consider the following statements : 1. An Ordinance can amend any Central Act. An Ordinance can abridge a II. Fundamental Right. III. An Ordinance can come into effect from a back date. Which of the statements given above are correct?",
    options: ["I and II only", "II and III only", "I and Ill only", "I, II and III"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q51). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-52",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Indian Polity",
    question: "Consider the following pairs : Description State Arunachal : The capital is named after I. Pradesh a fort, and the State has two National Parks II. Nagaland :The State came into existence on the basis of a Constitutional Amendment Act III. Tripura :Initially a Part 'C' State, it became a centrally administered territory with the reorganization of States in 1956 and later attained the status of a full-fledged State How many of the above pairs are correctly matched?",
    options: ["Only one", "Only two", "All the three", "None"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q52). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-53",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Indian Polity",
    question: "With reference to India, consider the following: The Inter-State Council I. The National Security Council II. III. Zonal Councils How many of the above were established as per the provisions of the Constitution of India?",
    options: ["Only one", "Only two", "All the three", "None"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q53). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-54",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Indian Polity",
    question: "Consider the following statements : The Constitution of India explicitly I. mentions that in certain spheres the Governor of a State acts in his /her own discretion. II. The President of India can, of his/her own, reserve a bill passed by a State Legislature for his/ her consideration without it being forwarded by the Governor of the State concerned. Which of the statements given above is /are correct?",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q54). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-55",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Indian Polity",
    question: "Consider the following pairs: Stated under Provision in the Constitution of India :The Directive Separation of Judiciary from the Executive in Principles of the State the public services of Policy the State II. Valuing and preserving : The Fundaof the rich heritage of mental Duties our composite culture :The FundaIII. Prohibition of employmental Rights ment of children below the age of 14 years in factories How many of the above pairs are correctly matched?",
    options: ["Only one", "Only two", "All the three", "None"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q55). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-56",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Indian Polity",
    question: "Consider the following statements : With reference to the Constitution of India, if an area in a State is declared as Scheduled Area under the Fifth Schedule 1. the State Government loses its executive power in such areas and local body assumes total administration the Union Government can take II. over the total administration of such areas under certain circumstances on the recommendations of the Governor Which of the statements given above is/are correct?",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answerIndex: 3,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q56). Correct option: (d).",
  },
  {
    id: "upsc-2025-gs1-57",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "With reference to India, consider the following pairs Union Ministry Organization Ministry of The National I. Commerce and Automotive Board Industry Ministry of Heavy II. The Coir Board Industries Ministry of Micro, III. The National Small and Medium Centre for Trade Information Enterprises How many of the above pairs are correctly matched?",
    options: ["Only one", "Only two", "All the three", "None"],
    answerIndex: 3,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q57). Correct option: (d).",
  },
  {
    id: "upsc-2025-gs1-58",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Indian Polity",
    question: "Consider the following subjects under the Constitution of India 1. List I-Union List, in the Seventh Schedule II. Extent of the executive power of a State III. Conditions of the Governor's office For a constitutional amendment with respect to which of the above, ratification by the Legislatures of not less than one-half of the States is required before presenting the bill to the President of India for assent?",
    options: ["I and II only", "II and III only", "I and III only", "I, II and III"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q58). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-59",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Indian Polity",
    question: "With reference to the Indian polity, consider the following statements: The Governor of a State is not answerable to any court for the exercise and performance of the powers and duties of his / her office. No criminal proceedings shall be II. instituted or continued against the Governor during his/her term of office. III. Members of a State Legislature are not liable to any proceedings in any court in respect of anything said within the House. Which of the statements given above are correct?",
    options: ["I and II only", "II and III only", "I and III only", "I, II and III"],
    answerIndex: 3,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q59). Correct option: (d).",
  },
  {
    id: "upsc-2025-gs1-60",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Consider the following activities: 1. Production of crude oil Refining, storage and distribution II. of petroleum III. Marketing and sale of petroleum products IV. Production of natural gas How many of the above activities are regulated by the Petroleum and Natural Gas Regulatory Board in our country?",
    options: ["Only one", "Only two", "Only three 1P.T.O.", "All the four"],
    answerIndex: 1,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q60). Correct option: (b).",
  },
  {
    id: "upsc-2025-gs1-61",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Economy",
    question: "Suppose the revenue expenditure is \u20ac 80,000 crores and the revenue Government are receipts of the The Government crores. \u00a3 60,000 budget also shows borrowings of 7 10,000 crores and interest payments of \u00a3 6,000 crores. Which of the following statements are correct? 1. Revenue deficit is 7 20,000 crores. II. Fiscal deficit is \u00a7 10,000 crores. III. Primary deficit is \u00a3 4,000 crores. Select the correct answer using the code given below.",
    options: ["I and II only", "II and III only", "I and III only", "I, II and III"],
    answerIndex: 3,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q61). Correct option: (d).",
  },
  {
    id: "upsc-2025-gs1-62",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Science & Tech",
    question: "India is one of the founding members of the International North-South Transport Corridor (INSTC), a multimodal transportation corridor, which will connect",
    options: ["India to Central Asia to Europe via Iran", "India to Central Asia via China", "India to South-East Asia through Bangladesh and Myanmar", "India to Europe through Azerbaijan"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q62). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-63",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Consider the following statements: Statement I: Of the two major ethanol producers in the world, i.e., Brazil and the United States of America, the former produces more ethanol than the latter. Statement II: Unlike in the United States of America where corn is the principal feedstock for ethanol production, sugarcane is the principal feedstock for ethanol production in Brazil. Which one of the following is correct in respect of the above statements?",
    options: ["Both Statement I and Statement II are correct and Statement II explains Statement I", "Both Statement I and Statement II are correct but Statement II does not explain Statement I is correct but", "Statement Statement II is not correct", "Statement I is not correct but Statement II is correct"],
    answerIndex: 3,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q63). Correct option: (d).",
  },
  {
    id: "upsc-2025-gs1-64",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Economy",
    question: "The World Bank warned that India could become one of the first places where wet-bulb temperatures routinely exceed 35 \u00b0C. Which of the following statements best reflects) the implication of the above-said report? 1. Peninsular India will most likely suffer from flooding, tropical cyclones and droughts. II. The survival of animals including humans will be affected as shedding of their body heat becomes through perspiration difficult. Select the correct answer using the code given below.",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q64). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-65",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Economy",
    question: "A country's fiscal deficit stands at It is receiving \u20ac 50,000 crores. F 10,000 crores through non-debt creating capital receipts. The country's interest liabilities are 7 1,500 crores. What is the gross primary deficit?",
    options: ["748,500 crores", "\u00a3 51,500 crores", "# 58,500 crores", "None of the above"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q65). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-66",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Economy",
    question: "Which of the following statements with regard to recommendations of the 15th Finance Commission of India are correct? 1. It has recommended grants of 74,800 crores from the year 2022-23 to the year 2025-26 for incentivizing States to enhance educational outcomes. 45% of the net proceeds of Union II. taxes are to be shared with States. 7 45,000 crores are to be kept as III. performance-based incentive for all States for carrying out agricultural reforms. IV. It reintroduced tax effort criteria to reward fiscal performance. Select the correct answer using the code given below.",
    options: ["I, II and III", "I, II and IV", "I, III and IV", "II, III and IV"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q66). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-67",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Economy",
    question: "Consider the following statements in respect of the International Bank for Development Reconstruction and (IBRD) : 1. It provides loans and guarantees to middle income countries. 11. It works single-handedly to help developing countries to reduce poverty. III. It was established to help Europe rebuild after the World War II. Which of the statements given above are correct?",
    options: ["I and II only", "II and III only", "I and III only", "I, II and III"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q67). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-68",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Consider the following statements in respect of RTGS and NEFT : 1. In RTGS, the settlement time is instantaneous while in case of NEFT, it takes some time to settle payments. II. In RTGS, the customer is charged for inward transactions while that is not the case for NEFT. III. Operating hours for RTGS are restricted on certain days while this is not true for NEFT Which of the statements given above is/are correct?",
    options: ["I only", "I and II", "I and III", "III only"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q68). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-69",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Science & Tech",
    question: "Consider the following countries : 1. United Arab Emirates France II. III. Germany IV. Singapore V. Bangladesh How many countries amongst the above are there other than India where international merchant payments are accepted under UPI?",
    options: ["Only two", "Only three", "Only four", "All the five"],
    answerIndex: 1,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q69). Correct option: (b).",
  },
  {
    id: "upsc-2025-gs1-70",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Consider the following statements about PM Surya Ghar Muft Bijli Yojana' 1. It targets installation of one crore solar rooftop panels in the residential sector. II. The Ministry of New and Renewable Energy aims to impart training on installation, operation, maintenance and repairs of solar rooftop systems at grassroot levels. III. It aims to create more than three lakhs skilled manpower through fresh skilling, and upskilling, under scheme component of capacity building. Which of the statements given above are correct?",
    options: ["I and II only", "I and III only", "II and III only", "I, II and III"],
    answerIndex: 3,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q70). Correct option: (d).",
  },
  {
    id: "upsc-2025-gs1-71",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "History & Culture",
    question: "\"Sedition has become my religion\" was the famous statement given by Gandhiji at the time of",
    options: ["the Champaran Satyagraha", "publicly violating Salt Law at Dandi", "attending the Second Round Table Conference in London", "the launch of the Out India Movement"],
    answerIndex: 1,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q71). Correct option: (b).",
  },
  {
    id: "upsc-2025-gs1-72",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "The famous female figurine known as Dancing Girl', found at Mohenjo-daro, is made of",
    options: ["carnelian", "clay", "bronze", "gold"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q72). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-73",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Who provided legal defence to the people arrested in the aftermath of Chauri Chaura incident?",
    options: ["C. R. Das Malaviya and Mohan", "Madan Krishna Kant", "Dr. Saifuddin Kitchlew and Khwaja Hasan Nizami", "M. A. Jinnah"],
    answerIndex: 1,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q73). Correct option: (b).",
  },
  {
    id: "upsc-2025-gs1-74",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "History & Culture",
    question: "Subsequent to which one of the following events, Gandhiji, who consistently opposed untouchability and appealed for its eradication from all spheres, decided to include the upliftment of 'Harijans' in his political and social programme?",
    options: ["The Poona Pact Gandhi-Irwin Agreement", "The (Delhi Pact)", "Arrest of Congress leadership at the time of the Quit India Movement", "Promulgation of the Government of India Act, 1935"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q74). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-75",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Consider the following fruits : Papaya I. Pineapple II. III. Guava How many of the above were introduced in India by the Portuguese in the sixteenth and seventeenth centuries?",
    options: ["Only one", "Only two", "All the three", "None"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q75). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-76",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Consider the following countries United Kingdom I. II. Denmark III. New Zealand IV. Australia V. Brazil How many of the above countries have more than four time zones?",
    options: ["All the five", "Only four", "Only three", "Only two"],
    answerIndex: 1,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q76). Correct option: (b).",
  },
  {
    id: "upsc-2025-gs1-77",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Consider the following statements: Anadyr in Siberia and Nome in I. Alaska are a few kilometers from each other, but when people are waking up and getting set for breakfast in these cities, it would be different days. II. When it is Monday in Anadyr, it is Tuesday in Nome. Which of the statements given above is /are correct?",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q77). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-78",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Who among the following was the founder of the 'Self-Respect Movement'?",
    options: ["'Periyar' E. V. Ramaswamy Naicker", "Dr. B. R. Ambedkar", "Bhaskarrao Jadhav", "Dinkarrao Javalkar"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q78). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-79",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Consider the following pairs: Resource-rich in Country Diamond Botswana I. Lithium Chile HI. Nickel Indonesia Ill. In how many of the above rows is the given information correctly matched?",
    options: ["Only one", "Only two", "All the three", "None"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q79). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-80",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Consider the following pairs: Country Region Mallorca Italy I. Spain Normandy II. France Sardinia III. In how many of the above rows is the given information correctly matched?",
    options: ["Only one", "Only two", "All the three", "None"],
    answerIndex: 3,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q80). Correct option: (d).",
  },
  {
    id: "upsc-2025-gs1-81",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Consider the following statements : Statement I : Some rare earth elements are used in the manufacture of flat television screens and computer monitors. Statement II: Some rare earth elements have phosphorescent properties. Which one of the following is correct in respect of the above statements?",
    options: ["Both Statement I and Statement II Statement II are correct and explains Statement I", "Both Statement I and Statement II are correct but Statement II does not explain Statement I I is correct but", "Statement Statement II is not correct", "Statement I is not correct but Statement II is correct"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q81). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-82",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Consider the following statements : Indian Railwavs have prepared a I. National Rail Plan (NRP) to create a future ready' railway system by 2028. 'Kavach' is an Automatic Train II. Protection system developed in collaboration with Germany. III. 'Kavach' system consists of RFID tags fitted on track in station section. Which of the statements given above are not correct?",
    options: ["I and II only", "II and III only", "I and III only", "I, II and III"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q82). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-83",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Geography",
    question: "Consider the following space missions : 1. Axiom-4 SpaDeX II. III. Gaganyaan How many of the space missions given above encourage and support microgravity research?",
    options: ["Only one", "Only two", "All the three defence,", "None"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q83). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-84",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "With reference to India's consider the following pairs: Description Aircraft type Maritime patrol Dornier-228 I. aircraft IL-76 :Supersonic combat II. aircraft Military transport III. C-17 Globemaster III aircraft How many of the pairs given above are correctly matched?",
    options: ["Only one", "Only two", "All the three", "None"],
    answerIndex: 1,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q84). Correct option: (b).",
  },
  {
    id: "upsc-2025-gs1-85",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Artificial way of causing rainfall to reduce air pollution makes use of",
    options: ["silver iodide and potassium iodide", "silver nitrate and potassium iodide", "silver iodide and potassium nitrate", "silver nitrate and potassium chloride"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q85). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-86",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Indian Polity",
    question: "Consider the following statements with regard to pardoning power of the President of India: 1. The exercise of this power by the President can be subjected to limited judicial review. II. The President can exercise this power without the advice of the Central Government. Which of the statements given above is /are correct?",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q86). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-87",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Indian Polity",
    question: "Consider the following statements : 1. On the dissolution of the House of the People, the Speaker shall not vacate his /her office until immediately before the first meeting of the House of the People after the dissolution. According to the provisions of the HI. Constitution of India, a Member of the House of the People on being elected as Speaker shall resign from his/ her political party immediately. III. The Speaker of the House of the People may be removed from his /her office by a resolution of the House of the People passed by a majority of all the then Members of the House, provided that no resolution shall be moved unless at least fourteen days' notice has been given of the intention to move the resolution. Which of the statements given above are correct?",
    options: ["I and II only", "II and III only", "I and III only", "I, II and III"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q87). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-88",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Indian Polity",
    question: "Consider the following statements : 1. If any question arises as to whether a Member of the House of the People has become subiect to disqualification under the 10th Schedule, the President's decision in accordance with the opinion of the Council of Union Ministers shall be final. There is no mention of the word II. political party' in the Constitution of India. Which of the statements given above is /are correct?",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answerIndex: 3,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q88). Correct option: (d).",
  },
  {
    id: "upsc-2025-gs1-89",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Geography",
    question: "Consider the following statements Statement I: In India, State Governments have no power for making rules for grant of concessions in respect of extraction of minor minerals even though such minerals are located in their territories. Statement II: In India, the Central Government has the power to notify minor minerals under the relevant law. Which one of the following is correct in respect of the above statements?",
    options: ["Both Statement I and Statement II II are correct and Statement explains Statement I", "Both Statement I and Statement II are correct but Statement II does not explain Statement I but I is correct", "Statement Statement II is not correct", "Statement I is not correct but Statement II is correct"],
    answerIndex: 3,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q89). Correct option: (d).",
  },
  {
    id: "upsc-2025-gs1-90",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Environment & Ecology",
    question: "Which organization has enacted the Nature Restoration Law (NRL) to tackle climate change and biodiversity loss?",
    options: ["The European Union", "The World Bank", "The Organization for Economic Cooperation and Development and Food Agriculture", "The Organization"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q90). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-91",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Indian Polity",
    question: "Consider the following statements : Panchayats at the intermediate I. level exist in all States. To be eligible to be a Member of II. a Panchayat at the intermediate level, a person should attain the age of thirty years. III. The Chief Minister of a State constitutes a commission to review the financial position of Panchayats at the intermediate levels and to make recommendations regarding the distribution of net proceeds of taxes and duties, leviable by the State, between the State and Panchayats at the intermediate level. Which of the statements given above are not correct?",
    options: ["I and II only", "II and III only", "I and III only", "I, II and III"],
    answerIndex: 3,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q91). Correct option: (d).",
  },
  {
    id: "upsc-2025-gs1-92",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Consider the following statements in respect of BIMSTEC 1. It is a regional organization consisting of seven member States till January 2025. It came into existence with the II. signing of the Dhaka Declaration, 1999. III. Bangladesh, India, Sri Lanka, Thailand and Nepal are founding member States of BIMSTEC. IV. In BIMSTEC, the subsector of tourism' is being led by India. Which of the statements given above is /are correct?",
    options: ["I and II", "II and III", "I and IV", "I only"],
    answerIndex: 3,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q92). Correct option: (d).",
  },
  {
    id: "upsc-2025-gs1-93",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Indian Polity",
    question: "Who amongst the following are members of the Jury to select the recipient of 'Gandhi Peace Prize? 1. The President of India II. The Prime Minister of India III. The Chief Justice of India IV. The Leader of Opposition in the Lok Sabha Select the correct answer using the code given below.",
    options: ["II and IV only", "I, II and III", "II, III and IV", "I and III only"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q93). Correct option: (c).",
  },
  {
    id: "upsc-2025-gs1-94",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "GPS-Aided Geo Augmented Navigation (GAGAN) uses a system of ground stations to provide necessary augmentation. Which of the following statements is/are correct in respect of GAGAN? 1. It is designed to provide additional accuracy and integrity. It will allow more uniform and high II. quality air traffic management. III. It will provide benefits only in aviation but not in other modes of transportation. Select the correct answer using the code given below.",
    options: ["I, II and III", "II and III only", "I only", "I and II only"],
    answerIndex: 3,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q94). Correct option: (d).",
  },
  {
    id: "upsc-2025-gs1-95",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Science & Tech",
    question: "Consider the following statements regarding AI Action Summit held in Grand Palais, Paris in February 2025 : 1. Co-chaired with India, the event builds on the advances made at the Bletchley Park Summit held in 2023 and the Seoul Summit held in 2024. Along with other countries, US and II. UK also signed the declaration on inclusive and sustainable AI. Which of the statements given above is /are correct?",
    options: ["I only", "II only", "Both I and II", "Neither I nor II"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q95). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-96",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Science & Tech",
    question: "Consider the following pairs: : 2026 1. International Year of the Woman Farmer : 2027 International Year of II. Sustainable and Resilient Tourism :2025 III. International Year of Peace and Trust IV. International Year of Asteroid : 2029 Awareness and Planetary Defence How many of the fairs given above are correctly matched",
    options: ["Only one", "Only two", "Only three", "All the four"],
    answerIndex: 3,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q96). Correct option: (d).",
  },
  {
    id: "upsc-2025-gs1-97",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Consider the following statements with regard to BRICS: 16th BRICS Summit was held 1. under the Chairship of Russia in Kazan. Indonesia has become a full \u041f. member of BRICS. III. The theme of the 16th BRICS Summit was Strengthening Multiculturalism for Just Global Development and Security. Which of the statements given above is /are correct?",
    options: ["I and II", "II and III", "I and III", "I only"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q97). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-98",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Indian Polity",
    question: "Consider the following statements about Lokpal 1. The power of Lokpal applies to public servants of India, but not to the Indian public servants posted outside India. The Chairperson or a Member shall II. not be a Member of the Parliament or a Member of the Legislature of any State or Union Territory, and only the Chief Justice of India, whether incumbent or retired, has to be its Chairperson. III. The Chairperson or a Member shall not be a person of less than forty-five years of age on the date of assuming office as the Chairperson or Member, as the case may be. IV. Lokpal cannot inquire into the allegations of corruption against a sitting Prime Minister of India. Which of the statements given above is /are correct?",
    options: ["III only", "II and III", "I and IV", "None of the above statements is correct"],
    answerIndex: 0,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q98). Correct option: (a).",
  },
  {
    id: "upsc-2025-gs1-99",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Consider the following statements in respect of the first Kho Kho World Cup: 1. The event was held in Delhi, India. II. Indian men beat Nepal with a score of 78-40 in the final to become the World Champion in men category. III. Indian women beat Nepal with a score of 54-36 in the final to become the World Champion in women category. Which of the statements given above is/are correct?",
    options: ["I only", "II and III only", "I and III only", "I, II and III"],
    answerIndex: 1,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q99). Correct option: (b).",
  },
  {
    id: "upsc-2025-gs1-100",
    examId: "upsc",
    year: 2025,
    paper: "GS Paper I",
    topic: "Current Affairs",
    question: "Consider the following statements : In the finals of the 45th Chess I. Olympiad held in 2024, Gukesh Dommaraiu became the world's youngest winner after defeating Russian player lan the Nepomniachtchi. II. Abhimanyu Mishra, an American chess player, holds the record of becoming world's youngest ever Grandmaster. Which of the statements given above is /are correct?",
    options: ["I only", "II only", "Both I and II", "Neither I nor II SPACE FOR ROUGH WORK SPACE FOR ROUGH WORK 25SS"],
    answerIndex: 2,
    explanation: "Official UPSC CSE Prelims 2025 GS Paper-I (Set A, Q100). Correct option: (c).",
  },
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
  // ── UPSC CSE Mains 2026: GS-II (All 20 Questions) ───────────────────────────
  {
    id: "upsc-mains-2026-gs2-1",
    examId: "upsc",
    year: 2026,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Polity",
    question:
      "Right to privacy relating to self-identity is very dear to every human being and well protected under Article 21 of the Constitution. In this context, examine the effect of the amendment in 2026, to the Transgender Persons (Protection of Rights) Act, 2019.",
    approachHint:
      "Cite NALSA (2014) & Puttaswamy (2017) self-identification privacy jurisprudence, District Magistrate certificate hurdles under the 2019 Act, and how the 2026 amendment aligns identity certification, welfare, and non-discrimination.",
  },
  {
    id: "upsc-mains-2026-gs2-2",
    examId: "upsc",
    year: 2026,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Polity",
    question:
      "\"Women as a class neither belong to a minority group nor are they regarded as forming a backward class.\" In the light of this statement, discuss the evolution of women's reservation from local bodies to Parliament.",
    approachHint:
      "Trace 73rd/74th Amendments (Art 243D/243T 33% reservation) through repeated Women's Reservation Bills to the 106th Constitutional Amendment Act (Nari Shakti Vandan Adhiniyam, Art 330A/332A) and delimitation linkage.",
  },
  {
    id: "upsc-mains-2026-gs2-3",
    examId: "upsc",
    year: 2026,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Polity",
    question:
      "Examine whether the constitutional office of the Lok Sabha Speaker has become vulnerable to partisan politics under the current anti-defection regime. What institutional changes are required to ensure the neutrality of the Lok Sabha Speaker in managing a polarised House?",
    approachHint:
      "Cite Tenth Schedule adjudication powers, Kihoto Hollohan (1992), Keisham Meghachandra (2020), no-time-limit delays, and UK Speaker convention (resigning party whip, uncontested seat) or independent tribunal.",
  },
  {
    id: "upsc-mains-2026-gs2-4",
    examId: "upsc",
    year: 2026,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Polity",
    question:
      "Is the right to vote a fundamental right? Discuss the position of the Election Commission of India while undertaking the revision of electoral rolls. Can it also examine the question of citizenship of voters?",
    approachHint:
      "Distinguish statutory/constitutional right (Art 326, RPA 1951 Sec 62, PUCL/Anoop Baranwal nuances) from Fundamental Rights; explain ECI's Art 324 & RPA 1950 roll revision powers vs Citizenship Act/MHA/Foreigners Tribunal domain.",
  },
  {
    id: "upsc-mains-2026-gs2-5",
    examId: "upsc",
    year: 2026,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Polity",
    question:
      "Do constitutional bodies like the National Commission for Scheduled Castes (NCSC) and the National Commission for Scheduled Tribes (NCST) possess adequate enforcement powers to secure substantive social equality? Suggest measures to enhance their institutional effectiveness.",
    approachHint:
      "Explain Articles 338 & 338A (civil court powers for inquiry/summons, but recommendatory reports lacking binding punitive enforcement); suggest statutory follow-up timelines, dedicated prosecution cells, and parliamentary debate.",
  },
  {
    id: "upsc-mains-2026-gs2-6",
    examId: "upsc",
    year: 2026,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Social Justice",
    question:
      "Does India's tribal development policy reflect the aspirations for a socially grounded and equity-based governance? Justify your answer.",
    approachHint:
      "Evaluate Fifth/Sixth Schedules, PESA, FRA 2006, Van Dhan, PM-JANMAN, EMRS alongside implementation gaps in Gram Sabha consent, displacement, and forest rights.",
  },
  {
    id: "upsc-mains-2026-gs2-7",
    examId: "upsc",
    year: 2026,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Social Justice",
    question:
      "Malnutrition in India is not merely a public health concern; it is also a challenge of social equity, human development and effective welfare governance. Discuss.",
    approachHint:
      "Connect NFHS stunting/wasting/anemia disparities across caste/gender/region to WASH, NFSA/Poshan 2.0 convergence, and last-mile Anganwadi governance.",
  },
  {
    id: "upsc-mains-2026-gs2-8",
    examId: "upsc",
    year: 2026,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Governance",
    question:
      "Analyse the advantages and limitations of the generalist structure of the Indian Civil Services in contemporary governance.",
    approachHint:
      "Balance cross-sector coordination, crisis leadership, and federal integration against domain-skill deficits in AI/fintech/climate policy; cite Mission Karmayogi & lateral entry.",
  },
  {
    id: "upsc-mains-2026-gs2-9",
    examId: "upsc",
    year: 2026,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "International Relations",
    question:
      "\"IPMDA (Indo-Pacific Partnership for Maritime Domain Awareness) bridges the gap between India's SAGAR (Security and Growth for All in the Region) vision and the Quad's collective Indo-Pacific strategy.\" Make a critical assessment of the statement focusing on IPMDA.",
    approachHint:
      "Explain Quad's IPMDA (commercial satellite RF tracking of dark vessels, IUU fishing, HADR) linking IFC-IOR Gurugram with Pacific/SE Asian fusion centers while preserving non-military inclusivity.",
  },
  {
    id: "upsc-mains-2026-gs2-10",
    examId: "upsc",
    year: 2026,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "International Relations",
    question:
      "\"BRICS acts as a powerful counterweight in global governance, actively amplifying the voice and influence of the Global South.\" Explain the role of BRICS in projecting itself as an alternative to other groupings.",
    approachHint:
      "Discuss BRICS+ expansion, New Development Bank (NDB), local-currency settlement, WTO/IMF quota reform demands, and India's balancing role between Global South solidarity and Western ties.",
  },
  {
    id: "upsc-mains-2026-gs2-11",
    examId: "upsc",
    year: 2026,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Polity",
    question:
      "Discuss the position of the Governor in the federal polity of India. What is the nature of his power while giving assent to a bill passed by the State Legislature? Is he bound by the aid and advice of his Council of Ministers in all his functions?",
    approachHint:
      "Cover Articles 153–163 & 200–201, Shamsher Singh & Nabam Rebia rulings, Punjab/TN Governor assent cases ('as soon as possible'), and explicit vs situational discretionary powers.",
  },
  {
    id: "upsc-mains-2026-gs2-12",
    examId: "upsc",
    year: 2026,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Polity",
    question:
      "What is meant by judicial legislation? In this context, discuss the verdicts of the apex court allowing \"passive euthanasia\" and a \"living will\".",
    approachHint:
      "Define judicial gap-filling under Article 141/142; trace Aruna Shanbaug (2011) → Common Cause (2018) → 2023 simplification of Advance Medical Directives (living will) under Right to Die with Dignity (Art 21).",
  },
  {
    id: "upsc-mains-2026-gs2-13",
    examId: "upsc",
    year: 2026,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Polity",
    question:
      "How far has the Indian federal framework been successful in accommodating regional and cultural diversities? Highlight the role of asymmetric federalism and suggest measures to make dispute resolution mechanisms more effective.",
    approachHint:
      "Cite Art 371A-J, Fifth/Sixth Schedules, linguistic states, GST Council vs Inter-State Council (Art 263) revitalization and river-water tribunal reforms.",
  },
  {
    id: "upsc-mains-2026-gs2-14",
    examId: "upsc",
    year: 2026,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Polity",
    question:
      "Examine how the separation of powers is practised in India compared to the rigid presidential model of the United States of America. In this context, compare the actual authority of the Indian Prime Minister with that of the President of the USA.",
    approachHint:
      "Contrast India's executive-legislature fusion (Art 75 collective responsibility, coalition constraints, judicial review) with US checks & balances (veto, Senate confirmation, fixed term).",
  },
  {
    id: "upsc-mains-2026-gs2-15",
    examId: "upsc",
    year: 2026,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Governance",
    question:
      "To what extent do pressure groups, social movements and corporate lobbies deepen pluralistic democracy in India by representing excluded interests? Analyse whether the growing convergence of corporate wealth and political power poses a threat to the autonomy of formal democratic institutions.",
    approachHint:
      "Balance Mazdoor Kisan Shakti Sangathan (RTI)/Narmada/farmer movements with opaque electoral funding, regulatory capture, and need for lobbying/campaign-finance transparency.",
  },
  {
    id: "upsc-mains-2026-gs2-16",
    examId: "upsc",
    year: 2026,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Governance",
    question:
      "\"Transparency and accountability in governance are not about controlling corruption but about creating the trust of stakeholders in the policy process by following the Rule of Law and Participatory Governance.\" Comment.",
    approachHint:
      "Discuss proactive RTI Sec 4 disclosures, social audits, pre-legislative consultation, and institutional legitimacy beyond punitive vigilance.",
  },
  {
    id: "upsc-mains-2026-gs2-17",
    examId: "upsc",
    year: 2026,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Social Justice",
    question:
      "Can the constitutional mandate of rights-based welfare be effectively realised in the context of non-integrated governance and minimal public investment? Examine.",
    approachHint:
      "Analyze DPSP & statutory rights (RTE, NFSA, MGNREGA) constrained by siloed ministries, low health/education GDP share, and fragmented beneficiary registries.",
  },
  {
    id: "upsc-mains-2026-gs2-18",
    examId: "upsc",
    year: 2026,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Social Justice",
    question:
      "Should education be treated primarily as a welfare obligation of the state or as a strategic investment for building a globally competitive, knowledge-driven nation? Critically evaluate.",
    approachHint:
      "Synthesize Article 21A equity/social mobility with NEP 2020 R&D/skilling/semiconductor-AI talent competitiveness.",
  },
  {
    id: "upsc-mains-2026-gs2-19",
    examId: "upsc",
    year: 2026,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "International Relations",
    question:
      "\"India's global diaspora acts as a vibrant bridge, a crucial economic factor and a knowledge-network that translates cultural heritage into geo-political influence and strategic capability worldwide.\" Critically examine this statement.",
    approachHint:
      "Highlight world-leading remittances, tech/academic leadership, diaspora diplomacy (US/Gulf/UK), soft power vs host-country political sensitivities and brain-drain concerns.",
  },
  {
    id: "upsc-mains-2026-gs2-20",
    examId: "upsc",
    year: 2026,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "International Relations",
    question:
      "\"China's Belt and Road Initiative (BRI) has transformed South Asia from a regional geo-space into a theater of major power competition.\" Analyse the strategic implications of the BRI on India's security and regional influence.",
    approachHint:
      "Examine CPEC (sovereignty over PoK), Hambantota/Gwadar dual-use ports, debt-trap diplomacy in Sri Lanka/Maldives/Nepal, and India's counter-strategy (SAGAR, IMEC, Chabahar, BIMSTEC).",
  },
  // ── UPSC CSE Mains 2026: GS-III (All 20 Questions) ──────────────────────────
  {
    id: "upsc-mains-2026-gs3-1",
    examId: "upsc",
    year: 2026,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Economy",
    question:
      "What do you mean by Digital Rupee? In this context, explain the working and progress of India's Central Bank Digital Currency (CBDC).",
    approachHint:
      "Define RBI e₹ (sovereign legal tender in retail e₹-R & wholesale e₹-W), two-tier bank distribution, offline/UPI interoperability pilots, and programmable subsidies.",
  },
  {
    id: "upsc-mains-2026-gs3-2",
    examId: "upsc",
    year: 2026,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Economy",
    question:
      "Examine the view that financial inclusion is an integral part of social and economic inclusion in a country like India. Also throw light on the usefulness of the RBI's Financial Inclusion Index.",
    approachHint:
      "Connect PMJDY/UPI/micro-credit to formalization & resilience; explain RBI FI-Index (0–100 across Access 35%, Usage 45%, Quality 20%).",
  },
  {
    id: "upsc-mains-2026-gs3-3",
    examId: "upsc",
    year: 2026,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Agriculture",
    question:
      "Describe the various Technology Missions initiated in Indian agriculture and examine their role in food security.",
    approachHint:
      "Cover Oilseeds & Palm Oil (NMEO-OP), Pulses, Horticulture (MIDH), Cotton, Digital Agriculture Mission, and reducing import dependence & yield gaps.",
  },
  {
    id: "upsc-mains-2026-gs3-4",
    examId: "upsc",
    year: 2026,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Agriculture",
    question:
      "Explain the factors responsible for inefficiency of agri-produce marketing. How e-commerce helps to reduce inefficiency of agri-produce marketing? Explain.",
    approachHint:
      "Detail fragmented APMCs, multi-tier intermediaries, post-harvest losses vs e-NAM, ONDC, FPO B2B platforms enabling transparent price discovery.",
  },
  {
    id: "upsc-mains-2026-gs3-5",
    examId: "upsc",
    year: 2026,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Science & Tech",
    question:
      "Explain by giving two examples, how biotechnology has helped the Indian farmers in processing their perishable crops.",
    approachHint:
      "Cite enzymatic fruit-juice clarification/pectinase processing, fermentation/probiotic dairy value-addition, RNAi/delayed-ripening tomato shelf-life extension, or bio-preservation.",
  },
  {
    id: "upsc-mains-2026-gs3-6",
    examId: "upsc",
    year: 2026,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Science & Tech",
    question:
      "Distinguish between a Fast Breeder Reactor (FBR) and a thermal nuclear reactor. In the context of first indigenously developed prototype FBR at Kalpakkam, explain the term 'criticality'. What are its implications for clean energy future of our country?",
    approachHint:
      "Compare fast neutrons/no moderator/breeding >1 fissile fuel (PFBR Kalpakkam Stage-2) with thermal moderators; define self-sustaining chain reaction (criticality) and Thorium Stage-3 pathway.",
  },
  {
    id: "upsc-mains-2026-gs3-7",
    examId: "upsc",
    year: 2026,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Environment & Disaster Management",
    question:
      "Discuss how the contradiction between 'rapid infrastructure development' and 'disaster-risk reduction' in ecologically-sensitive areas of India can be managed, with suitable examples.",
    approachHint:
      "Balance Himalayan/Western Ghats highways & hydro projects with carrying-capacity studies, slope stabilization, Silkyara/Joshimath lessons, and strict EIA compliance.",
  },
  {
    id: "upsc-mains-2026-gs3-8",
    examId: "upsc",
    year: 2026,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Environment",
    question:
      "Discuss the aim and goals of Kunming-Montreal global biodiversity framework. Mention India's commitments and initiatives to achieve the goals and targets of this framework giving suitable examples.",
    approachHint:
      "Cite 30x30 target (2030), 4 goals/23 targets, NBSAP update, MISHTI mangroves, Amrit Dharohar wetlands, Project Tiger/Cheetah, and IBCA.",
  },
  {
    id: "upsc-mains-2026-gs3-9",
    examId: "upsc",
    year: 2026,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Internal Security",
    question:
      "Explain how fake news and disinformation pose threat to Internal Security.",
    approachHint:
      "Detail mob lynchings, communal riots, election manipulation, military/border psy-ops, deepfakes, and remedies via IT Rules, PIB Fact Check, and media literacy.",
  },
  {
    id: "upsc-mains-2026-gs3-10",
    examId: "upsc",
    year: 2026,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Internal Security",
    question:
      "Discuss the strategic and developmental significance of Ladakh. How do initiatives like the Border Area Development Programme (BADP) and debates surrounding the Sixth Schedule address local aspirations?",
    approachHint:
      "Cover LAC/Siachen tri-junction geostrategy, solar/geothermal potential, Vibrant Villages/BRO connectivity vs ecological fragility, land/job safeguards, and Sixth Schedule autonomy demands.",
  },
  {
    id: "upsc-mains-2026-gs3-11",
    examId: "upsc",
    year: 2026,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Economy & Energy",
    question:
      "Explain the key challenges for India's energy security. What measures do you suggest for ensuring energy security along with economic growth and sustainability?",
    approachHint:
      "Discuss >85% crude import dependence, critical mineral supply chains, DISCOM losses, intermittency vs 500 GW renewables, Green Hydrogen, battery storage, and nuclear/biofuels.",
  },
  {
    id: "upsc-mains-2026-gs3-12",
    examId: "upsc",
    year: 2026,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Economy",
    question:
      "How are startups in India promoting entrepreneurship, innovation and employment? Discuss the global and domestic challenges in their working and suggest suitable measures to overcome these challenges.",
    approachHint:
      "Cite Startup India, DPI/UPI ecosystem, tier-2/3 unicorns vs funding winter, angel-tax/regulatory friction, deep-tech R&D gaps, and SIDBI Fund of Funds.",
  },
  {
    id: "upsc-mains-2026-gs3-13",
    examId: "upsc",
    year: 2026,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Agriculture",
    question:
      "How has Indian agriculture been transformed from food scarcity to food surplus level? Explain the various measures taken for crop diversification to sustain this momentum.",
    approachHint:
      "Trace Green Revolution (HYV/MSP/irrigation) to 330+ MT output, then address water/soil stress via millets, pulses, oilseeds, horticulture, agroforestry, and MSP/market incentives.",
  },
  {
    id: "upsc-mains-2026-gs3-14",
    examId: "upsc",
    year: 2026,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Agriculture & Economy",
    question:
      "Analyze the structure of farm subsidies in India in the light of World Trade Organization (WTO) norms and agreements. What are the key domestic policy challenges India faces regarding agricultural support mechanisms?",
    approachHint:
      "Explain AoA Amber/Blue/Green Boxes, 10% de minimis breach on rice/wheat MSP, Bali Peace Clause, and domestic fertilizer/power distortion vs DBT income support.",
  },
  {
    id: "upsc-mains-2026-gs3-15",
    examId: "upsc",
    year: 2026,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Science & Security",
    question:
      "Discuss the strategic objectives and technological capabilities of the Mission Drishti (or equivalent contemporary earth observation/surveillance satellite missions) in bolstering India's national security and resource monitoring framework.",
    approachHint:
      "Cover high-resolution optical/SAR all-weather imaging, border & maritime domain awareness, disaster mapping, and private space-tech synergy under IN-SPACe.",
  },
  {
    id: "upsc-mains-2026-gs3-16",
    examId: "upsc",
    year: 2026,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Science & Tech",
    question:
      "What is Agentic AI? Discuss its transformative potential across various economic sectors along with the associated ethical and security challenges.",
    approachHint:
      "Define autonomous goal-directed AI agents planning/executing multi-step workflows; examine productivity in healthcare/finance/governance vs prompt-injection, accountability, and job-displacement risks.",
  },
  {
    id: "upsc-mains-2026-gs3-17",
    examId: "upsc",
    year: 2026,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Environment",
    question:
      "Solid waste management remains a critical urban challenge in India. Compare the distinct approaches adopted by cities like Indore and Delhi, and suggest a comprehensive framework for replication nationwide.",
    approachHint:
      "Contrast Indore's 100% source segregation, door-to-door collection, bio-CNG/zero-landfill model with Delhi's legacy dumpsites (Ghazipur/Bhalswa), and propose EPR, tipping-fee reforms, and citizen behavior change.",
  },
  {
    id: "upsc-mains-2026-gs3-18",
    examId: "upsc",
    year: 2026,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Disaster Management",
    question:
      "Community-based disaster management (CBDM) is vital for building resilience against extreme weather events. Examine its significance and the challenges in institutionalizing local participation in India.",
    approachHint:
      "Highlight Aapda Mitra volunteers, Panchayat disaster plans, Odisha cyclone early-warning success vs funding/training gaps and top-down bureaucracy.",
  },
  {
    id: "upsc-mains-2026-gs3-19",
    examId: "upsc",
    year: 2026,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Internal Security",
    question:
      "Discuss the socio-economic and political transformation of Jammu and Kashmir following the abrogation of Article 370. What challenges remain in its complete mainstreaming and security consolidation?",
    approachHint:
      "Cover DDC/Assembly elections, central welfare laws, tourism/infra investment vs hybrid militancy in Pir Panjal, drone threats, and youth employment.",
  },
  {
    id: "upsc-mains-2026-gs3-20",
    examId: "upsc",
    year: 2026,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Internal Security",
    question:
      "Discuss counterfeit currency and money laundering as major sources of terror funding in India. State the actions being taken at the international level to check these menaces. Highlight the role of the Financial Action Task Force (FATF) and methods of compliance by its member states in preventing terror funding.",
    approachHint:
      "Link FICN, hawala, crypto/trade-based laundering to PMLA/UAPA/NIA; detail FATF 40 Recommendations, Grey/Black lists, mutual evaluations, and FIU-IND.",
  },
  // ── UPSC CSE Mains 2026: Essay (All 8 Topics) ───────────────────────────────
  {
    id: "upsc-mains-2026-essay-1",
    examId: "upsc",
    year: 2026,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section A • Philosophy & Life",
    question: "Oxymorons reflect the ironies of life.",
    approachHint:
      "Explore paradoxes—'deafening silence', 'cruel kindness', jobless growth, hyper-connected loneliness—and how contradictions reveal deeper human/societal truths.",
  },
  {
    id: "upsc-mains-2026-essay-2",
    examId: "upsc",
    year: 2026,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section A • Ethics & Mindset",
    question: "A grateful mind is very beautiful.",
    approachHint:
      "Reflect on gratitude as moral humility, social cohesion, intergenerational debt to nature/society, and antidote to entitlement and burnout.",
  },
  {
    id: "upsc-mains-2026-essay-3",
    examId: "upsc",
    year: 2026,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section A • Transformation",
    question: "A thorn is a changed bud.",
    approachHint:
      "Examine how adversity, deprivation, or rigid structures can harden potential into defensiveness—or, with nurturing conditions, transform resistance into growth.",
  },
  {
    id: "upsc-mains-2026-essay-4",
    examId: "upsc",
    year: 2026,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section A • Geopolitics & Society",
    question: "When two elephants fight, it is the grass that gets trampled.",
    approachHint:
      "Analyze US-China/superpower rivalry hurting Global South supply chains, proxy wars harming civilians, and domestic polarization sidelining ordinary citizens.",
  },
  {
    id: "upsc-mains-2026-essay-5",
    examId: "upsc",
    year: 2026,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section B • Nature & Spirit",
    question: "Nature is the symbol of the spirit.",
    approachHint:
      "Draw on Emerson/Tagore/Indian ecological philosophy—harmony with ecosystems mirroring inner clarity, and environmental crisis as a spiritual/ethical crisis.",
  },
  {
    id: "upsc-mains-2026-essay-6",
    examId: "upsc",
    year: 2026,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section B • Education & Inquiry",
    question: "A well-educated mind will always have more questions than answers.",
    approachHint:
      "Contrast rote learning with Socratic inquiry, scientific temper, lifelong curiosity, and intellectual humility in an era of instant AI answers.",
  },
  {
    id: "upsc-mains-2026-essay-7",
    examId: "upsc",
    year: 2026,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section B • Ethics & Governance",
    question: "Shelving hard decisions is the least ethical course.",
    approachHint:
      "Discuss moral courage vs bureaucratic/political procrastination in climate action, fiscal/welfare reforms, and crisis administration.",
  },
  {
    id: "upsc-mains-2026-essay-8",
    examId: "upsc",
    year: 2026,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section B • Leadership",
    question: "A good leader is one who follows the followers.",
    approachHint:
      "Explore servant leadership, democratic listening, Gandhi's grassroots empathy, and feedback-driven governance vs authoritarianism.",
  },
  // ── UPSC CSE Mains 2026: GS-IV Ethics (All 19 Parts: Section A + Case Studies)
  {
    id: "upsc-mains-2026-gs4-1a",
    examId: "upsc",
    year: 2026,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Ethics & AI Integrity",
    question:
      "Owing to paucity of time, a university professor generates a Ph.D. evaluation report using Artificial Intelligence and submits it with some modifications. Discuss this from the perspective of accountability and integrity.",
    approachHint:
      "Examine academic honesty, fiduciary duty to doctoral candidates, epistemic responsibility, disclosure norms, and erosion of scholarly trust.",
  },
  {
    id: "upsc-mains-2026-gs4-1b",
    examId: "upsc",
    year: 2026,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Ethics in Administration",
    question:
      "A business house is working on a project that could displace a forest community from their habitat. As the administrative officer of that district, what ethical challenges are you likely to face?",
    approachHint:
      "Balance developmental growth vs tribal/FRA rights, Gram Sabha consent, fair R&R, corporate lobbying pressure, and empathy for vulnerable communities.",
  },
  {
    id: "upsc-mains-2026-gs4-2a",
    examId: "upsc",
    year: 2026,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Medical & Administrative Ethics",
    question:
      "An endangered tribe has developed a severe skeletal deformity. A university research has identified a mineral supplement as a possible remedy, though clinical trials are yet to be conducted. Should the District Magistrate (DM) use this research on the tribe? Discuss from the perspective of medical and administrative ethics.",
    approachHint:
      "Apply non-maleficence ('do no harm'), informed consent, ICMR clinical-trial safeguards, compassionate-use protocols, and avoiding paternalistic experimentation on PVTGs.",
  },
  {
    id: "upsc-mains-2026-gs4-2b",
    examId: "upsc",
    year: 2026,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Human Rights & Security",
    question:
      "Discuss how national security can be balanced with concerns of human rights.",
    approachHint:
      "Apply proportionality test (Puttaswamy), due process, judicial oversight, non-derogable Article 21 protections, and avoiding collective punishment.",
  },
  {
    id: "upsc-mains-2026-gs4-3a",
    examId: "upsc",
    year: 2026,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Ethics & Thinkers",
    question:
      "Dr. B. R. Ambedkar had cautioned that employing civil disobedience within a constitutional democracy equates to endorsing 'anarchy'. How should modern democracies navigate the ethical dilemmas posed by civil disobedience movements that aim to promote social justice against policies that may raise genuine concerns?",
    approachHint:
      "Contrast Ambedkar's 'Grammar of Anarchy' (use constitutional remedies first) with peaceful non-violent dissent when institutional channels fail, emphasizing accountability and non-violence.",
  },
  {
    id: "upsc-mains-2026-gs4-3b",
    examId: "upsc",
    year: 2026,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Ethics & Thinkers",
    question:
      "In what ways can an Indian Administrative Officer apply Gandhi's notion of 'trusteeship' to ensure fairness in governance?",
    approachHint:
      "Treat public office, budgets, and natural resources as held in fiduciary trust for the poorest (Antyodaya), curbing cronyism and conspicuous privilege.",
  },
  {
    id: "upsc-mains-2026-gs4-3c",
    examId: "upsc",
    year: 2026,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Ethics & Thinkers",
    question:
      "\"The arms are fair when the intent of bearing them is just.\" — William Shakespeare. What does this quotation convey to you in the present context?",
    approachHint:
      "Connect to Just War Theory (jus ad bellum & jus in bello), proportional state force, self-defense vs aggression, and moral intent in law enforcement.",
  },
  {
    id: "upsc-mains-2026-gs4-4a",
    examId: "upsc",
    year: 2026,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Bio-ethics",
    question:
      "Examine the ethical tension between paternalism and beneficence in a doctor persuading a patient's family to choose surgery.",
    approachHint:
      "Balance medical beneficence with patient autonomy and informed consent, avoiding coercive medical paternalism.",
  },
  {
    id: "upsc-mains-2026-gs4-4b",
    examId: "upsc",
    year: 2026,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Public Administration",
    question:
      "Discuss the difference and friction between 'efficiency' and 'effectiveness' in public service governance, and how to balance both to raise productivity.",
    approachHint:
      "Distinguish doing things right/low cost (efficiency) from doing the right things/achieving outcomes (effectiveness), e.g. quick file disposal vs genuine citizen welfare.",
  },
  {
    id: "upsc-mains-2026-gs4-5a",
    examId: "upsc",
    year: 2026,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Rules vs Empathy",
    question:
      "Examine the ethical dilemma between strict rule enforcement and fulfilling children's fundamental Right to Education in remote, under-resourced schools.",
    approachHint:
      "Apply spirit of the law over rigid literalism, equity-based flexibility, and proactive administrative facilitation for remote learners.",
  },
  {
    id: "upsc-mains-2026-gs4-5b",
    examId: "upsc",
    year: 2026,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "International Ethics",
    question:
      "Critically examine how ethics are often subjugated to strategic self-interests in international relations.",
    approachHint:
      "Contrast realism (national interest, selective sanctions, arms deals) with cosmopolitanism, humanitarian law, and Vasudhaiva Kutumbakam.",
  },
  {
    id: "upsc-mains-2026-gs4-6a",
    examId: "upsc",
    year: 2026,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Rules vs Empathy",
    question:
      "A District Magistrate stops a teacher's transfer on his Personal Assistant's request. Analyse the ethical tension between empathy and adherence to rules.",
    approachHint:
      "Examine favoritism/arbitrariness risk vs genuine humanitarian hardship; advocate transparent, rule-bound hardship transfer policies rather than ad-hoc discretion.",
  },
  {
    id: "upsc-mains-2026-gs4-6b",
    examId: "upsc",
    year: 2026,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Moral Philosophy",
    question:
      "Helping those who suffer is a moral duty, not mere charity. Discuss in the context of individual and state responsibilities.",
    approachHint:
      "Contrast discretionary philanthropy with Kantian duty, social-contract justice (Rawls), and constitutional welfare obligations.",
  },
  {
    id: "upsc-mains-2026-gs4-7",
    examId: "upsc",
    year: 2026,
    paper: "GS-IV",
    marks: 20,
    wordLimit: 250,
    topic: "Case Study • Medical Ethics",
    question:
      "Case Study: During a surgery, a surgeon removes a patient's uterus based solely on a relative's consent without the patient's own informed consent. Analyse the ethical, legal, and professional accountability issues involved.",
    approachHint:
      "Highlight bodily autonomy (Article 21), informed consent doctrine, breach of medical ethics, and institutional/regulatory safeguards.",
  },
  {
    id: "upsc-mains-2026-gs4-8",
    examId: "upsc",
    year: 2026,
    paper: "GS-IV",
    marks: 20,
    wordLimit: 250,
    topic: "Case Study • AI & Algorithmic Bias",
    question:
      "Case Study: As Superintendent of Police, your AI-based predictive policing system is accused of algorithmic bias against an immigrant neighbourhood. Examine the ethical issues and outline a fair, accountable course of action.",
    approachHint:
      "Audit training data bias, suspend automated targeting, ensure human-in-the-loop oversight, community dialogue, and transparent grievance redressal.",
  },
  {
    id: "upsc-mains-2026-gs4-9",
    examId: "upsc",
    year: 2026,
    paper: "GS-IV",
    marks: 20,
    wordLimit: 250,
    topic: "Case Study • Anti-Corruption",
    question:
      "Case Study: As District Collector, you uncover and dismantle an entrenched bribery network operating around change-of-land-use (CLU) applications. Discuss the ethical dilemmas, systemic reforms, and courage required.",
    approachHint:
      "Digitize CLU workflows with time-bound SLAs, protect whistleblowers, initiate vigilance/departmental action, and eliminate discretionary bottlenecks.",
  },
  {
    id: "upsc-mains-2026-gs4-10",
    examId: "upsc",
    year: 2026,
    paper: "GS-IV",
    marks: 20,
    wordLimit: 250,
    topic: "Case Study • Welfare & Tech Exclusion",
    question:
      "Case Study: Biometric authentication failures in the Public Distribution System (PDS) are denying rations to elderly and manual-labour beneficiaries. Balance fiscal probity and leak prevention with empathy and food security.",
    approachHint:
      "Provide exception-handling mechanisms (OTP/iris/nominee/offline register), never deny food over tech failure, and conduct social audits.",
  },
  {
    id: "upsc-mains-2026-gs4-11",
    examId: "upsc",
    year: 2026,
    paper: "GS-IV",
    marks: 20,
    wordLimit: 250,
    topic: "Case Study • Crisis Management",
    question:
      "Case Study: As District Magistrate in a border district experiencing violent ethnic conflict, outline your ethical priorities and action plan to restore law, order, and inter-community trust.",
    approachHint:
      "Ensure impartial policing, relief camps, peace committees with community elders, rumour control, and protection of vulnerable minorities.",
  },
  {
    id: "upsc-mains-2026-gs4-12",
    examId: "upsc",
    year: 2026,
    paper: "GS-IV",
    marks: 20,
    wordLimit: 250,
    topic: "Case Study • Strategic & Defence Ethics",
    question:
      "Case Study: Evaluate the ethical considerations involved in choosing between two foreign countries for a major arms export deal, balancing economic/strategic gains against human rights and regional stability.",
    approachHint:
      "Assess end-use monitoring, international humanitarian law compliance, regional conflict escalation risks, and transparent defence-export policy.",
  },
  // ── UPSC CSE Mains 2025: GS-I (All 20 Questions) ────────────────────────────
  {
    id: "upsc-mains-2025-gs1-1",
    examId: "upsc",
    year: 2025,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "History & Culture",
    question: "Discuss the salient features of the Harappan architecture.",
    approachHint:
      "Cover grid-iron town planning (Mohenjo-daro, Harappa, Dholavira), citadel vs lower town, baked standardized bricks, Great Bath, covered drainage, and granaries.",
  },
  {
    id: "upsc-mains-2025-gs1-2",
    examId: "upsc",
    year: 2025,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "History & Culture",
    question: "Examine the main aspects of Akbar's religious syncretism.",
    approachHint:
      "Cover Sulh-i-Kul (universal peace), Ibadat Khana debates at Fatehpur Sikri, Mahzar Nama, abolition of Jizya & pilgrimage tax, Din-i-Ilahi, and Rajput alliances.",
  },
  {
    id: "upsc-mains-2025-gs1-3",
    examId: "upsc",
    year: 2025,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "History & Culture",
    question:
      "'The sculptors filled the Chandella artform with resilient vigor and breadth of life.' Elucidate.",
    approachHint:
      "Detail Khajuraho Nagara-style Panchayatana temples (Kandariya Mahadeva, Lakshmana), high-relief sandstone sculptures, celestial nayikas, and harmony of spiritual and secular life.",
  },
  {
    id: "upsc-mains-2025-gs1-4",
    examId: "upsc",
    year: 2025,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Geography",
    question:
      "How are climate change and the sea level rise affecting the very existence of many island nations? Discuss with examples.",
    approachHint:
      "Cite thermal expansion & glacier melt threatening SIDS (Maldives, Tuvalu, Kiribati, Marshall Islands), saltwater intrusion, coastal erosion, and climate-refugee sovereignty issues.",
  },
  {
    id: "upsc-mains-2025-gs1-5",
    examId: "upsc",
    year: 2025,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Geography",
    question:
      "What are non-farm primary activities? How are these activities related to physiographic features in India? Discuss with suitable examples.",
    approachHint:
      "Cover forestry, fishing, mining/quarrying, and pastoralism linked to coastal plains, Chota Nagpur plateau, Himalayan pastures, and forest belts.",
  },
  {
    id: "upsc-mains-2025-gs1-6",
    examId: "upsc",
    year: 2025,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Geography",
    question:
      "Explain briefly the ecological and economic benefits of solar energy generation in India with suitable examples.",
    approachHint:
      "Cite Bhadla/Pavagada solar parks, PM-KUSUM, PM Surya Ghar, coal-emission cuts, rural jobs, and lower import bills.",
  },
  {
    id: "upsc-mains-2025-gs1-7",
    examId: "upsc",
    year: 2025,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Geography",
    question:
      "What are Tsunamis? How and where are they formed? What are their consequences? Explain with examples.",
    approachHint:
      "Explain undersea subduction earthquakes/landslides (Pacific Ring of Fire, 2004 Indian Ocean, 2011 Tohoku), wave shoaling near coasts, flooding, and INCOIS early warning.",
  },
  {
    id: "upsc-mains-2025-gs1-8",
    examId: "upsc",
    year: 2025,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Society",
    question:
      "How does smart city in India address the issues of urban poverty and distributive justice?",
    approachHint:
      "Evaluate Area-Based Development vs slum inclusivity, affordable housing (PMAY-U), public transit, digital service delivery, and gentrification risks.",
  },
  {
    id: "upsc-mains-2025-gs1-9",
    examId: "upsc",
    year: 2025,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Society & Governance",
    question:
      "The ethos of civil service in India stands for the combination of professionalism with nationalistic consciousness. Elaborate.",
    approachHint:
      "Connect Sardar Patel's 'Steel Frame', constitutional patriotism, impartiality, and technical competence in serving diverse citizens.",
  },
  {
    id: "upsc-mains-2025-gs1-10",
    examId: "upsc",
    year: 2025,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Society",
    question:
      "How does the multiplicity of ethnic and cultural identities shape the concept of Indian nationhood? Discuss.",
    approachHint:
      "Explain civic-constitutional nationalism accommodating linguistic, religious, and tribal pluralism ('salad bowl' vs assimilation).",
  },
  {
    id: "upsc-mains-2025-gs1-11",
    examId: "upsc",
    year: 2025,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "History & Culture",
    question:
      "Mahatma Jotirao Phule's writings and efforts of social reforms touched issues of almost all subaltern classes. Discuss.",
    approachHint:
      "Cite Satyashodhak Samaj (1873), Gulamgiri, Shetkaryacha Asud, girls' & Dalit schools with Savitribai Phule, widow remarriage, and anti-caste egalitarianism.",
  },
  {
    id: "upsc-mains-2025-gs1-12",
    examId: "upsc",
    year: 2025,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "History & Culture",
    question:
      "Trace India's consolidation process during the early phase of independence in terms of polity, economy, education, and international relations.",
    approachHint:
      "Cover princely-state integration & Constitution, mixed-economy Planning Commission & PSUs, IITs/UGC/CSIR, and Non-Aligned Movement (NAM).",
  },
  {
    id: "upsc-mains-2025-gs1-13",
    examId: "upsc",
    year: 2025,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "History & Culture",
    question:
      "The French Revolution has enduring relevance to the contemporary world. Explain.",
    approachHint:
      "Trace Liberty, Equality, Fraternity, popular sovereignty, secularism, codification of rights, and echoes in modern constitutionalism (including India's Preamble).",
  },
  {
    id: "upsc-mains-2025-gs1-14",
    examId: "upsc",
    year: 2025,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Geography",
    question:
      "Give a geographical explanation of the distribution of offshore oil reserves of the world. How are they different from the onshore occurrences of oil reserves?",
    approachHint:
      "Explain continental-shelf marine sedimentary basins (Persian Gulf, North Sea, Gulf of Mexico, Mumbai High, KG Basin) vs onshore fold/foreland basins and extraction/environmental differences.",
  },
  {
    id: "upsc-mains-2025-gs1-15",
    examId: "upsc",
    year: 2025,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Geography",
    question:
      "How can Artificial Intelligence (AI) and drones be effectively used along with GIS and RS techniques in locational and areal planning?",
    approachHint:
      "Cite SVAMITVA drone land mapping, PM Gati Shakti GIS layers, precision agriculture, urban flood modelling, and disaster damage assessment.",
  },
  {
    id: "upsc-mains-2025-gs1-16",
    examId: "upsc",
    year: 2025,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Geography",
    question:
      "Discuss how the changes in shape and sizes of continents and ocean basins of the planet take place due to tectonic movements of the crustal masses.",
    approachHint:
      "Explain Plate Tectonics, seafloor spreading (Atlantic widening), subduction (Pacific shrinking), continental rifting (East African Rift), and Himalayan orogeny.",
  },
  {
    id: "upsc-mains-2025-gs1-17",
    examId: "upsc",
    year: 2025,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Geography",
    question:
      "Discuss the distribution and density of population in the Ganga River Basin with special reference to land, soil, and water resources.",
    approachHint:
      "Link fertile alluvial plains (Khadar/Bhangar), flat terrain, perennial river/groundwater availability to >500/sq km density and emerging water-stress challenges.",
  },
  {
    id: "upsc-mains-2025-gs1-18",
    examId: "upsc",
    year: 2025,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Society",
    question:
      "Achieving sustainable growth with emphasis on environmental protection could not meet poor people's needs in a country like India. Comment.",
    approachHint:
      "Examine green transition vs livelihood/energy-access trade-offs, forest-dwelling communities, just transition, and pro-poor green jobs.",
  },
  {
    id: "upsc-mains-2025-gs1-19",
    examId: "upsc",
    year: 2025,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Society",
    question:
      "How do you account for the growing fast food industries given that there are increased health concerns in modern society? Illustrate your answer with the Indian experience.",
    approachHint:
      "Analyze dual-income urban time poverty, aggressive marketing, ultra-processed affordability, youth culture, glocalization (McAloo/paneer), alongside rising obesity/NCDs.",
  },
  {
    id: "upsc-mains-2025-gs1-20",
    examId: "upsc",
    year: 2025,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Society",
    question:
      "Does tribal development in India centre around two axes, those of displacement and of rehabilitation? Give your opinion.",
    approachHint:
      "Critique mining/dam displacement & LARR 2013 gaps while highlighting positive pillars: education (EMRS), health (Sickle Cell Mission), FRA 2006, and Van Dhan livelihoods.",
  },
  // ── UPSC CSE Mains 2025: Essay (All 8 Topics) ───────────────────────────────
  {
    id: "upsc-mains-2025-essay-1",
    examId: "upsc",
    year: 2025,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section A • Truth & Society",
    question: "Truth knows no color.",
    approachHint:
      "Examine universality of scientific, moral, and historical truth beyond race, caste, ideology, or partisan propaganda.",
  },
  {
    id: "upsc-mains-2025-essay-2",
    examId: "upsc",
    year: 2025,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section A • Strategy & Diplomacy",
    question: "The supreme art of war is to subdue the enemy without fighting.",
    approachHint:
      "Draw on Sun Tzu, Chanakya's Sama-Dana-Bheda-Danda, soft power, deterrence, economic/cyber diplomacy, and non-violent persuasion.",
  },
  {
    id: "upsc-mains-2025-essay-3",
    examId: "upsc",
    year: 2025,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section A • Philosophy & Ideas",
    question: "Thought finds a world and creates one also.",
    approachHint:
      "Explore how human inquiry discovers physical laws while imagination/ideology constructs institutions, constitutions, and digital worlds.",
  },
  {
    id: "upsc-mains-2025-essay-4",
    examId: "upsc",
    year: 2025,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section A • Resilience",
    question: "Best lessons are learnt through bitter experiences.",
    approachHint:
      "Reflect on individual failures, economic crises (1991 BoP reforms), pandemics, and how adversity fosters wisdom and reform.",
  },
  {
    id: "upsc-mains-2025-essay-5",
    examId: "upsc",
    year: 2025,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section B • Patience & Clarity",
    question: "Muddy water is best cleared by leaving it alone.",
    approachHint:
      "Discuss Lao Tzu's stillness, avoiding reactive panic in personal crises, monetary/policy over-intervention, and ecological self-healing.",
  },
  {
    id: "upsc-mains-2025-essay-6",
    examId: "upsc",
    year: 2025,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section B • Wisdom & Time",
    question: "The years teach much which the days never know.",
    approachHint:
      "Contrast short-term headlines/metrics with long-term compounding wisdom in institutions, relationships, climate, and nation-building (Emerson).",
  },
  {
    id: "upsc-mains-2025-essay-7",
    examId: "upsc",
    year: 2025,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section B • Life Philosophy",
    question: "It is best to see life as a journey, not as a destination.",
    approachHint:
      "Explore process vs outcome, lifelong learning, Nishkama Karma, sustainable development as continuous stewardship rather than a static endpoint.",
  },
  {
    id: "upsc-mains-2025-essay-8",
    examId: "upsc",
    year: 2025,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section B • Ethics & Economics",
    question: "Contentment is natural wealth; luxury is artificial poverty.",
    approachHint:
      "Reflect on Socrates/Gandhi ('enough for need, not greed'), consumerism-driven debt/anxiety, ecological limits, and minimalist well-being.",
  },
  // ── UPSC CSE Mains 2025: GS-II (All 20 Questions) ───────────────────────────
  {
    id: "upsc-mains-2025-gs2-1",
    examId: "upsc",
    year: 2025,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Polity",
    question:
      "Discuss the 'corrupt practices' for the purpose of the Representation of the People Act, 1951. Analyze whether the increase in the assets of the legislators and/or their associates, disproportionate to their known sources of income, would constitute 'undue influence' and consequently a corrupt practice.",
    approachHint:
      "Cite RPA 1951 Sec 123 (bribery, undue influence, booth capturing, hate speech), Lok Prahari & SC asset-disclosure jurisprudence (Art 19(1)(a) voter right to know), and non-disclosure vs disproportionate wealth.",
  },
  {
    id: "upsc-mains-2025-gs2-2",
    examId: "upsc",
    year: 2025,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Polity",
    question:
      "Comment on the need of administrative tribunals as compared to the court system. Assess the impact of the recent tribunal reforms through rationalization of tribunals made in 2021.",
    approachHint:
      "Cite Art 323A/323B, L. Chandra Kumar (1997), specialized speedy adjudication vs Tribunal Reforms Act 2021 (abolition of tribunals, tenure/appointment independence concerns in Madras Bar Assn cases).",
  },
  {
    id: "upsc-mains-2025-gs2-3",
    examId: "upsc",
    year: 2025,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Polity",
    question:
      "Compare and contrast the President's power to pardon in India and in the USA, including judicial limits and 'pre-emptive pardons'.",
    approachHint:
      "Contrast Art 72 (bound by Council of Ministers' aid & advice, Epuru Sudhakar limited judicial review, post-conviction) with US Art II Sec 2 (plenary, pre-emptive/pre-indictment pardons, no federal-state crossover).",
  },
  {
    id: "upsc-mains-2025-gs2-4",
    examId: "upsc",
    year: 2025,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Polity",
    question:
      "Discuss the nature of Jammu and Kashmir Legislative Assembly after the Jammu and Kashmir Reorganization Act, 2019. Briefly describe the powers and functions of the Assembly of the Union Territory of Jammu and Kashmir.",
    approachHint:
      "Explain UT with Legislature (Art 239A model), State List minus Public Order & Police (Entries 1 & 2), LG powers, and Concurrent List overriding rules.",
  },
  {
    id: "upsc-mains-2025-gs2-5",
    examId: "upsc",
    year: 2025,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Polity",
    question:
      "\"The Attorney General of India plays a crucial role in guiding the legal framework of the Union Government and ensuring sound governance through legal counsel.\" Discuss his responsibilities, rights and limitations in this regard.",
    approachHint:
      "Cover Article 76 & 88 (right of audience in all courts, Parliament participation without vote), duty to advise Union, and limitations (no private criminal defense/adverse advice against Govt).",
  },
  {
    id: "upsc-mains-2025-gs2-6",
    examId: "upsc",
    year: 2025,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Social Justice",
    question:
      "\"Women's social capital complements in advancing empowerment and gender equity.\" Explain.",
    approachHint:
      "Cite Kudumbashree/DAY-NRLM SHGs, Lakhpati Didi, collective credit & peer solidarity building agency, political voice in Panchayats, and bargaining power.",
  },
  {
    id: "upsc-mains-2025-gs2-7",
    examId: "upsc",
    year: 2025,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Governance",
    question:
      "\"E-governance projects have a built-in bias towards technology and back-end integration than user-centric designs.\" Examine.",
    approachHint:
      "Discuss biometric/OTP exclusions, English-heavy portals, fragmented UX vs Bhashini, UMANG, DigiLocker, and human-assisted CSCs.",
  },
  {
    id: "upsc-mains-2025-gs2-8",
    examId: "upsc",
    year: 2025,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Governance",
    question:
      "Distinguish between 'anti-State' and 'non-State' actors with reference to Civil Society Organizations. Discuss their impact on governance and policy-making in India.",
    approachHint:
      "Differentiate lawful CSOs/NGOs (RTI, environmental/social audits, service delivery) from subversive/extremist actors, and balance FCRA transparency with civic space.",
  },
  {
    id: "upsc-mains-2025-gs2-9",
    examId: "upsc",
    year: 2025,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "International Relations",
    question:
      "Examine the India–Africa digital partnership as a model of mutual respect and South–South co-development.",
    approachHint:
      "Cite India Stack (UPI, DigiLocker, MOSIP), e-VidyaBharati & e-ArogyaBharati (tele-education/tele-medicine), Pan-African e-Network, and zero debt-trap capacity building.",
  },
  {
    id: "upsc-mains-2025-gs2-10",
    examId: "upsc",
    year: 2025,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "International Relations",
    question:
      "\"Elucidate the claim that with waning globalisation, the post-Cold War world is becoming a site of sovereign nationalism.\"",
    approachHint:
      "Discuss tariff wars, reshoring/friend-shoring, WTO paralysis, migration barriers, critical-tech export controls, and strategic autonomy.",
  },
  {
    id: "upsc-mains-2025-gs2-11",
    examId: "upsc",
    year: 2025,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Polity",
    question:
      "\"Constitutional morality is the fulcrum which acts as an essential check upon the high functionaries and citizens alike...\" In view of the above observation of the Supreme Court, explain the concept of constitutional morality and its application to ensure balance between judicial independence and judicial accountability in India.",
    approachHint:
      "Define Ambedkar's constitutional morality, SC rulings (Navtej Johar, NCT Delhi), NJAC vs Collegium transparency, in-house inquiry, and recusal/asset norms.",
  },
  {
    id: "upsc-mains-2025-gs2-12",
    examId: "upsc",
    year: 2025,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Polity",
    question:
      "\"Indian Constitution has conferred the amending power on the ordinary legislative institutions with a few procedural hurdles.\" In view of this statement, examine the procedural and substantive limitations on the amending power of the Parliament to change the Constitution.",
    approachHint:
      "Detail Article 368 (special majority + state ratification for federal provisions), 24th Amendment, and Kesavananda Bharati (1973) / Minerva Mills Basic Structure substantive limits.",
  },
  {
    id: "upsc-mains-2025-gs2-13",
    examId: "upsc",
    year: 2025,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Polity",
    question:
      "Discuss the evolution of collegium system in India. Critically examine the advantages and disadvantages of the system of appointment of the Judges of the Supreme Court of India and that of the USA.",
    approachHint:
      "Trace First/Second/Third Judges Cases & NJAC (99th Amendment struck down); contrast India's judicial-led collegium (insulation vs opacity) with US Presidential nomination + Senate confirmation (democratic legitimacy vs politicization).",
  },
  {
    id: "upsc-mains-2025-gs2-14",
    examId: "upsc",
    year: 2025,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Polity",
    question:
      "Examine the evolving pattern of Centre-State financial relations in the context of planned development in India. How far have the recent reforms impacted the fiscal federalism in India?",
    approachHint:
      "Trace Planning Commission discretionary grants → NITI Aayog, 14th/15th Finance Commission 41–42% tax devolution, GST Council cooperative federalism, and cess/surcharge debates.",
  },
  {
    id: "upsc-mains-2025-gs2-15",
    examId: "upsc",
    year: 2025,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Governance",
    question:
      "What are environmental pressure groups? Discuss their role in raising awareness, influencing policies and advocating for environmental protection in India.",
    approachHint:
      "Cite Chipko, Narmada Bachao, Silent Valley, CSE/TERI research, NGT PILs, EIA public hearings, and balancing green advocacy with sustainable infrastructure.",
  },
  {
    id: "upsc-mains-2025-gs2-16",
    examId: "upsc",
    year: 2025,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Social Justice",
    question:
      "Inequality in the ownership pattern of resources is one of the major causes of poverty. Discuss in the context of 'paradox of poverty'.",
    approachHint:
      "Explain persistent deprivation amid aggregate GDP growth: skewed land/capital/credit ownership, informalization, digital/education divides, and asset-building reforms.",
  },
  {
    id: "upsc-mains-2025-gs2-17",
    examId: "upsc",
    year: 2025,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Governance",
    question:
      "\"In contemporary development models, decision-making and problem-solving responsibilities are not located close to the source of information and execution defeating the objectives of development.\" Critically evaluate.",
    approachHint:
      "Apply subsidiarity principle, critique top-down one-size-fits-all schemes, and advocate 3Fs devolution (Funds, Functions, Functionaries) to PRIs/ULBs.",
  },
  {
    id: "upsc-mains-2025-gs2-18",
    examId: "upsc",
    year: 2025,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Social Justice",
    question:
      "The National Commission for Protection of Child Rights has to address the challenges faced by children in the digital era. Examine the existing policies and suggest measures the Commission can initiate to tackle the issue.",
    approachHint:
      "Cover cyberbullying, CSAM, gaming/screen addiction, DPDP Act verifiable parental consent, POCSO/IT Rules, and NCPCR digital literacy & platform audits.",
  },
  {
    id: "upsc-mains-2025-gs2-19",
    examId: "upsc",
    year: 2025,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "International Relations",
    question:
      "\"Energy security constitutes the dominant kingpin of India's foreign policy, and is linked with India's overarching influence in Middle Eastern countries.\" How would you integrate energy security with India's foreign policy trajectories in the coming years?",
    approachHint:
      "Connect Gulf crude/LNG (UAE, Saudi, Qatar, Iraq) & strategic reserves with diversification (Russia/US), International Solar Alliance, Green Hydrogen corridors, and IMEC.",
  },
  {
    id: "upsc-mains-2025-gs2-20",
    examId: "upsc",
    year: 2025,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "International Relations",
    question:
      "\"The reform process in the United Nations remains unresolved, because of the delicate imbalance of East and West and entanglement of the USA vs. Russo-Chinese alliance.\" Examine and critically evaluate the East-West policy confrontations in this regard.",
    approachHint:
      "Analyze UNSC P5 veto gridlock, G4/L.69 text-based negotiations, US-Russia-China rivalries on Ukraine/Indo-Pacific, and India's push for multipolar UNSC reform.",
  },
  // ── UPSC CSE Mains 2025: GS-III (All 20 Questions) ──────────────────────────
  {
    id: "upsc-mains-2025-gs3-1",
    examId: "upsc",
    year: 2025,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Economy",
    question:
      "Distinguish between the Human Development Index (HDI) and the Inequality-adjusted Human Development Index (IHDI) with special reference to India. Why is the IHDI considered a better indicator of inclusive growth?",
    approachHint:
      "Explain UNDP HDI (health, education, GNI per capita) vs IHDI discounting each dimension for inequality; cite India's ~25–30% IHDI loss showing distributional gaps.",
  },
  {
    id: "upsc-mains-2025-gs3-2",
    examId: "upsc",
    year: 2025,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Economy",
    question:
      "What are the challenges before the Indian economy when the world is moving away from free trade and multilateralism to protectionism and bilateralism? How can these challenges be met?",
    approachHint:
      "Cover tariff walls, CBAM carbon border taxes, WTO Appellate Body paralysis, export headwinds vs bilateral FTAs (UAE, Australia, EFTA), PLI competitiveness, and domestic market depth.",
  },
  {
    id: "upsc-mains-2025-gs3-3",
    examId: "upsc",
    year: 2025,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Agriculture",
    question:
      "Explain the factors influencing the decision of the farmers on the selection of high value crops in India.",
    approachHint:
      "Cover MSP certainty bias vs horticulture/spices/floriculture returns, cold-chain/transport access, credit/crop insurance, price volatility, and FPO/contract-farming linkages.",
  },
  {
    id: "upsc-mains-2025-gs3-4",
    examId: "upsc",
    year: 2025,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Agriculture",
    question:
      "Discuss the scope and significance of supply chain management of agricultural commodities in India.",
    approachHint:
      "Link farm-to-fork cold chains, packhouses, e-NAM/AgriStack, and Mega Food Parks to cutting 15–30% post-harvest losses and boosting farmer share in consumer rupee.",
  },
  {
    id: "upsc-mains-2025-gs3-5",
    examId: "upsc",
    year: 2025,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Science & Tech",
    question:
      "Outline India's nuclear fusion energy programme and its key technological contributions to the International Thermonuclear Experimental Reactor (ITER).",
    approachHint:
      "Highlight IPR Gandhinagar (ADITYA, SST-1 tokamaks), India's 10% in-kind ITER stake (world's largest cryostat by L&T, cooling/cryogenic lines, RF heating, diagnostic neutral beam).",
  },
  {
    id: "upsc-mains-2025-gs3-6",
    examId: "upsc",
    year: 2025,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Science & Tech",
    question:
      "Examine how clean technology and biotechnology can accelerate India's target of energy independence by 2047.",
    approachHint:
      "Cover BioE3 policy, 2G ethanol/compressed biogas (SATAT), algal/microbial biofuels, green hydrogen, and grid-scale storage.",
  },
  {
    id: "upsc-mains-2025-gs3-7",
    examId: "upsc",
    year: 2025,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Environment",
    question:
      "What is Carbon Capture, Utilisation and Storage (CCUS)? Discuss its role and challenges in tackling climate change in India.",
    approachHint:
      "Explain post-combustion/direct-air capture, EOR/mineralization/green-urea use, hard-to-abate steel/cement sectors vs high capex and geological storage mapping.",
  },
  {
    id: "upsc-mains-2025-gs3-8",
    examId: "upsc",
    year: 2025,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Environment",
    question:
      "Analyse the causes of seawater intrusion into coastal aquifers in India and suggest sustainable remedies.",
    approachHint:
      "Link over-pumping in coastal cities/farms (Chennai, Gujarat), sea-level rise, and sand mining to hydraulic gradient reversal; suggest recharge wells, check dams, and regulated extraction.",
  },
  {
    id: "upsc-mains-2025-gs3-9",
    examId: "upsc",
    year: 2025,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Internal Security",
    question:
      "Examine the changing manifestations of terrorism in India and evaluate the State's counter-measures.",
    approachHint:
      "Cover hybrid/lone-wolf attacks, encrypted apps, drones, narco-terror, crypto funding vs UAPA/NIA, NATGRID, MAC, and border fencing.",
  },
  {
    id: "upsc-mains-2025-gs3-10",
    examId: "upsc",
    year: 2025,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Internal Security",
    question:
      "In the context of the goal to eliminate Left Wing Extremism (LWE) by 2026, examine its impact and the government's multi-pronged measures.",
    approachHint:
      "Discuss SAMADHAN doctrine, Bastariya battalions, fortified police stations, PMGSY roads/4G towers, EMRS/FRA rights, and sharp decline in LWE-affected districts.",
  },
  {
    id: "upsc-mains-2025-gs3-11",
    examId: "upsc",
    year: 2025,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Economy",
    question:
      "Explain how the Fiscal Health Index (FHI) can be used as a tool for assessing the fiscal performance of states in India. In what way would it encourage the states to adopt prudent and sustainable fiscal policies?",
    approachHint:
      "Cover NITI Aayog FHI sub-indices (Quality of Expenditure, Revenue Mobilization, Fiscal Prudence, Debt Index, Debt Sustainability) curbing populist freebies and incentivizing capex.",
  },
  {
    id: "upsc-mains-2025-gs3-12",
    examId: "upsc",
    year: 2025,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Economy",
    question:
      "Discuss the rationale of the Production Linked Incentive (PLI) scheme. What are its achievements? In what way can the functioning and outcomes of the scheme be improved?",
    approachHint:
      "Analyze 14 sectors, smartphone/electronics export surge, import substitution vs low domestic value-addition/MSME spillover; suggest R&D linkage, customs simplification, and timely payouts.",
  },
  {
    id: "upsc-mains-2025-gs3-13",
    examId: "upsc",
    year: 2025,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Environment & Water",
    question:
      "Examine the major factors responsible for groundwater depletion in India and outline concrete steps to mitigate the crisis.",
    approachHint:
      "Cite free/subsidized agri power, water-intensive paddy/sugarcane in NW India, urban concretization vs Atal Bhujal Yojana, Jal Shakti Abhiyan, micro-irrigation, and crop diversification.",
  },
  {
    id: "upsc-mains-2025-gs3-14",
    examId: "upsc",
    year: 2025,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Agriculture & Economy",
    question:
      "Discuss the scope of food processing in India and suggest measures to generate large-scale employment in this sector.",
    approachHint:
      "Highlight <10% processing level, PMKSY/PMFME/PLI-FP, Mega Food Parks, cold chains, FSSAI standards, and rural women/youth skilling.",
  },
  {
    id: "upsc-mains-2025-gs3-15",
    examId: "upsc",
    year: 2025,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Science & Agriculture",
    question:
      "How can nanotechnology transform Indian agriculture and contribute to uplifting small and marginal farmers?",
    approachHint:
      "Cover IFFCO Nano Urea/Nano DAP reducing subsidy/runoff, nano-pesticides, nano-biosensors for soil health, smart packaging, alongside biosafety/toxicity regulation.",
  },
  {
    id: "upsc-mains-2025-gs3-16",
    examId: "upsc",
    year: 2025,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Science & Tech",
    question:
      "India aims to become a semiconductor manufacturing hub. What are the challenges faced by the semiconductor industry in India? Mention the salient features of the India Semiconductor Mission.",
    approachHint:
      "Detail $10B+ capex, ultrapure water/uninterrupted power, talent/IP ecosystem, global competition vs ISM 50% fiscal support, Dholera/Sanand/Morigaon fabs & OSATs, and DLI.",
  },
  {
    id: "upsc-mains-2025-gs3-17",
    examId: "upsc",
    year: 2025,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Environment",
    question:
      "Mineral resources are fundamental to the country's economy and these are exploited by mining. Why is mining considered an environmental hazard? Explain the remedial measures required to reduce the environmental hazard due to mining.",
    approachHint:
      "Cover deforestation, acid mine drainage, dust/silicosis, biodiversity loss vs Star Rating of mines, progressive mine closure, DMF community rehab, and satellite illegal-mining surveillance.",
  },
  {
    id: "upsc-mains-2025-gs3-18",
    examId: "upsc",
    year: 2025,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Environment",
    question:
      "Write a review on India's climate commitments under the Paris Agreement (2015) and mention how these have been further strengthened in COP26 (2021). In this direction, how has the first Nationally Determined Contribution intended by India been updated in 2022?",
    approachHint:
      "Trace 2015 NDCs → Panchamrit (COP26: 500 GW non-fossil, 2070 Net Zero) → 2022 Updated NDC (45% emission-intensity cut below 2005 levels, 50% cumulative non-fossil power capacity by 2030, LiFE).",
  },
  {
    id: "upsc-mains-2025-gs3-19",
    examId: "upsc",
    year: 2025,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Internal Security",
    question:
      "What are the major challenges to internal security and peace process in the North-Eastern States? Map the various peace accords and agreements initiated by the government in the past decade.",
    approachHint:
      "Discuss ethnic/tribal faultlines, AFSPA/border porosity (Myanmar), Manipur tensions; map Bodo (2020), Bru-Reang (2020), Karbi Anglong (2021), DNLA/ULFA (2023), and NLFT/ATTF (2024) accords.",
  },
  {
    id: "upsc-mains-2025-gs3-20",
    examId: "upsc",
    year: 2025,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Internal Security",
    question:
      "Why is maritime security vital to protect India's sea trade? Discuss maritime and coastal security challenges and the way forward.",
    approachHint:
      "Cite >90% trade by volume via SLOCs, Strait of Hormuz/Red Sea Houthi/piracy threats, 7,516 km coast, Chinese IOR presence vs IFC-IOR, Coastal Surveillance Network, Sagar Kavach, and SAGAR.",
  },
  // ── UPSC CSE Mains 2025: GS-IV Ethics (All 19 Parts: Section A + Case Studies)
  {
    id: "upsc-mains-2025-gs4-1a",
    examId: "upsc",
    year: 2025,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Digital & Social Media Ethics",
    question:
      "In the present digital age, social media has revolutionised our way of communication and interaction. However, it has raised several ethical issues and challenges. Describe the key ethical dilemmas in this regard.",
    approachHint:
      "Cover privacy/data harvesting, algorithmic echo chambers, deepfakes/misinformation, cyberbullying, and digital addiction vs free expression.",
  },
  {
    id: "upsc-mains-2025-gs4-1b",
    examId: "upsc",
    year: 2025,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Constitutional Morality",
    question:
      "\"Constitutional morality is not a natural sentiment but a product of civil education and adherence to the rule of law.\" Examine the significance of constitutional morality for a public servant, highlighting its role in promoting good governance and ensuring accountability in public administration.",
    approachHint:
      "Cite Ambedkar's quote, impartiality over majoritarian/personal bias, protecting minority/dissent rights, and institutional accountability.",
  },
  {
    id: "upsc-mains-2025-gs4-2a",
    examId: "upsc",
    year: 2025,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "International Ethics",
    question:
      "Carl von Clausewitz once said, \"War is diplomacy by other means.\" Critically analyse the above statement in the present context of contemporary geo-political conflict.",
    approachHint:
      "Critique coercive realism against UN Charter norms, nuclear deterrence, hybrid/cyber warfare, humanitarian law, and India's 'this is not an era of war' diplomacy.",
  },
  {
    id: "upsc-mains-2025-gs4-2b",
    examId: "upsc",
    year: 2025,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Environmental & Security Ethics",
    question:
      "Keeping national security in mind, examine the ethical dilemmas related to controversies over environmental clearance of development projects in ecologically sensitive border areas in the country.",
    approachHint:
      "Balance strategic border roads/hydro infrastructure with Himalayan fragility, disaster risk, indigenous livelihoods, and transparent EIA mitigation.",
  },
  {
    id: "upsc-mains-2025-gs4-3a",
    examId: "upsc",
    year: 2025,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Ethics & Thinkers",
    question:
      "\"Those who in trouble untroubled are, Will trouble trouble itself.\" — Thiruvalluvar. What does this quotation convey to you in the present context?",
    approachHint:
      "Highlight emotional intelligence, equanimity (Sthitaprajna), crisis resilience, and calm decision-making under administrative pressure.",
  },
  {
    id: "upsc-mains-2025-gs4-3b",
    examId: "upsc",
    year: 2025,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Ethics & Thinkers",
    question:
      "\"The greatest discovery of my generation is that a human being can alter his life by altering his attitudes.\" — William James. What does this quotation convey to you in the present context?",
    approachHint:
      "Discuss growth mindset, cognitive reframing, overcoming cynicism/victimhood, and proactive public-service attitude.",
  },
  {
    id: "upsc-mains-2025-gs4-3c",
    examId: "upsc",
    year: 2025,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Ethics & Thinkers",
    question:
      "\"The strength of a society is not in its laws, but in the morality of its people.\" — Swami Vivekananda. What does this quotation convey to you in the present context?",
    approachHint:
      "Explain why laws alone cannot curb corruption, tax evasion, or civic apathy without internalized civic virtue, empathy, and ethical education.",
  },
  {
    id: "upsc-mains-2025-gs4-4a",
    examId: "upsc",
    year: 2025,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Applied Ethics",
    question:
      "\"For any kind of social re-engineering by successfully implementing welfare schemes, a civil servant must use reason and critical thinking in an ethical framework.\" Justify this statement with suitable examples.",
    approachHint:
      "Combine evidence-based policy targeting (data/social audits) with ethical empathy (no exclusion of deserving poor).",
  },
  {
    id: "upsc-mains-2025-gs4-4b",
    examId: "upsc",
    year: 2025,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Ethics & Thinkers",
    question:
      "What are the major teachings of Mahavir? Explain their relevance in the present context.",
    approachHint:
      "Cover Ahimsa (non-violence), Satya, Asteya, Aparigraha (non-possession/sustainability), Brahmacharya, and Anekantavada (pluralism/tolerance in polarized times).",
  },
  {
    id: "upsc-mains-2025-gs4-5a",
    examId: "upsc",
    year: 2025,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Civil Service Values",
    question:
      "\"One who is devoted to one's duty attains highest perfection in life.\" Analyse this statement with reference to a sense of responsibility and personal fulfilment as a civil servant.",
    approachHint:
      "Connect Gita's Nishkama Karma and Swadharma to intrinsic motivation, accountability, and dignity in public service.",
  },
  {
    id: "upsc-mains-2025-gs4-5b",
    examId: "upsc",
    year: 2025,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Governance & Attitude",
    question:
      "Examine the shifting role of a civil servant from a traditional regulator to an enabler and facilitator of growth.",
    approachHint:
      "Contrast Inspector Raj/red-tape with ease of doing business, Mission Karmayogi, digital single-window facilitation, and trust-based governance.",
  },
  {
    id: "upsc-mains-2025-gs4-6a",
    examId: "upsc",
    year: 2025,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Work Culture & Probity",
    question:
      "Suggest concrete measures to build a value-based and compliance-based work culture supported by a Code of Ethics in public organizations.",
    approachHint:
      "Combine clear Code of Ethics (Nolan Principles), leadership by example, whistleblower protection, fair appraisals, and transparent SOPs.",
  },
  {
    id: "upsc-mains-2025-gs4-6b",
    examId: "upsc",
    year: 2025,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Probity in Governance",
    question:
      "What accountability measures are needed to stop under-utilisation and misuse of allocated public funds?",
    approachHint:
      "Cite PFMS real-time tracking, SNA/DBT, outcome budgeting, CAG/social audits, and fixing officer-level responsibility for March-rush or lapsed funds.",
  },
  {
    id: "upsc-mains-2025-gs4-7",
    examId: "upsc",
    year: 2025,
    paper: "GS-IV",
    marks: 20,
    wordLimit: 250,
    topic: "Case Study • Crisis & Personal Duty",
    question:
      "Case Study: Vijay, Deputy Commissioner of a remote hilly district hit by a devastating cloudburst (>200 dead, thousands stranded, roads/telecom snapped), learns his mother has passed away far away. Analyse the ethical dilemmas between filial duty and public crisis leadership, and outline his course of action.",
    approachHint:
      "Prioritize immediate life-saving relief & NDRF coordination while delegating structured command before brief personal leave if stabilized, demonstrating Nishkama Karma & emotional intelligence.",
  },
  {
    id: "upsc-mains-2025-gs4-8",
    examId: "upsc",
    year: 2025,
    paper: "GS-IV",
    marks: 20,
    wordLimit: 250,
    topic: "Case Study • Environment vs Welfare",
    question:
      "Case Study: You face pressure to clear an ecologically sensitive forest tract for building houses for homeless families. Examine the ethical issues and suggest a sustainable, humane resolution.",
    approachHint:
      "Balance shelter rights (Art 21) with intergenerational ecological stewardship; identify degraded/non-forest revenue land alternatives and compensatory afforestation.",
  },
  {
    id: "upsc-mains-2025-gs4-9",
    examId: "upsc",
    year: 2025,
    paper: "GS-IV",
    marks: 20,
    wordLimit: 250,
    topic: "Case Study • Conflict of Interest",
    question:
      "Case Study: Subhash, an upright PWD Secretary, is pressed by both his own son and the Minister-in-charge to alter the alignment/location of a major road project for vested interests. How should he uphold institutional integrity and objectivity?",
    approachHint:
      "Refuse undue influence politely with written technical/cost-benefit justification, maintain complete impartiality, and document decisions transparently.",
  },
  {
    id: "upsc-mains-2025-gs4-10",
    examId: "upsc",
    year: 2025,
    paper: "GS-IV",
    marks: 20,
    wordLimit: 250,
    topic: "Case Study • Financial Probity",
    question:
      "Case Study: A superior directs you to split a ₹35 lakh procurement into smaller bills to bypass higher financial sanction rules, hinting your Annual Confidential Report (ACR) is at stake. Evaluate your options and ethical stance.",
    approachHint:
      "Reject split-purchasing (violates GFR/financial propriety), request written orders if insisted, escalate via proper channels/vigilance if needed, and protect integrity over ACR fear.",
  },
  {
    id: "upsc-mains-2025-gs4-11",
    examId: "upsc",
    year: 2025,
    paper: "GS-IV",
    marks: 20,
    wordLimit: 250,
    topic: "Case Study • Welfare Accountability",
    question:
      "Case Study: You are tasked with restoring a mismanaged MGNREGA programme plagued by fictitious muster rolls and ghost payments. Outline your ethical and administrative action plan.",
    approachHint:
      "Order independent social audits, freeze ghost job cards, recover embezzled funds, enforce geo-tagged asset verification, and protect genuine workers' timely wages.",
  },
  {
    id: "upsc-mains-2025-gs4-12",
    examId: "upsc",
    year: 2025,
    paper: "GS-IV",
    marks: 20,
    wordLimit: 250,
    topic: "Case Study • Border & Humanitarian Ethics",
    question:
      "Case Study: At a North-East border check-post at night, civilian refugees along with armed foreign soldiers seek to cross over amid conflict across the border. Analyse the security, legal, and humanitarian dilemmas and your course of action.",
    approachHint:
      "Separate unarmed wounded civilians (humanitarian medical aid/shelter under strict screening) from armed soldiers (disarm, detain/deny entry per sovereignty & MHA/MEA protocols, alert higher command).",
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
  // ── UPSC CSE Mains 2023 (GS-I: 20/20, GS-II: 20/20, GS-III: 20/20, GS-IV: 19/19, Essay: 8/8) ──
  // GS-I (2023)
  {
    id: "upsc-mains-2023-gs1-1",
    examId: "upsc",
    year: 2023,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Ancient India & Geography",
    question: "Explain the role of geographical factors towards the development of Ancient India.",
    approachHint:
      "Discuss Himalayan passes (Khyber, Bolan), fertile Indo-Gangetic plains, Chota Nagpur iron ore for Magadha, Vindhyas as cultural bridge, and monsoon-driven maritime trade.",
  },
  {
    id: "upsc-mains-2023-gs1-2",
    examId: "upsc",
    year: 2023,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Modern Indian History",
    question:
      "What was the difference between Mahatma Gandhi and Rabindranath Tagore in their approach towards education and nationalism?",
    approachHint:
      "Contrast Gandhi's Nai Talim (craft-centred basic education) and Swadeshi mass nationalism with Tagore's Visva-Bharati cosmopolitanism and critique of narrow nationalism.",
  },
  {
    id: "upsc-mains-2023-gs1-3",
    examId: "upsc",
    year: 2023,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "World History",
    question:
      "Bring out the socio-economic effects of the introduction of railways in different countries of the world.",
    approachHint:
      "Compare industrialisation and market integration in Europe/USA with colonial extraction, deindustrialisation, and unintended national unification in India and other colonies.",
  },
  {
    id: "upsc-mains-2023-gs1-4",
    examId: "upsc",
    year: 2023,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Geography • Climate & Agriculture",
    question:
      "Discuss the consequences of climate change on the food security in tropical countries.",
    approachHint:
      "Cover erratic monsoons, heat stress on rice/wheat yields, pest proliferation, coastal salinisation, nutrition loss, and disproportionate impact on smallholders.",
  },
  {
    id: "upsc-mains-2023-gs1-5",
    examId: "upsc",
    year: 2023,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Geography • Water Resources",
    question:
      "Why is the world today confronted with a crisis of availability of and access to freshwater?",
    approachHint:
      "Cite uneven spatial distribution, groundwater over-extraction, pollution, climate-induced glacial retreat, urbanisation, and transboundary water conflicts.",
  },
  {
    id: "upsc-mains-2023-gs1-6",
    examId: "upsc",
    year: 2023,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Geomorphology",
    question:
      "How are the fjords formed? Why do they constitute some of the most picturesque areas of the world?",
    approachHint:
      "Explain glacial erosion of U-shaped coastal valleys followed by post-glacial sea-level rise, and highlight steep cliffs, deep calm waters, waterfalls, and Nordic/Patagonian scenery.",
  },
  {
    id: "upsc-mains-2023-gs1-7",
    examId: "upsc",
    year: 2023,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Geography & Society",
    question:
      "Why is the South-West Monsoon called 'Purvaiya' (easterly) in Bhojpur Region? How has this directional seasonal wind system influenced the cultural ethos of the region?",
    approachHint:
      "Explain Bay of Bengal branch deflection by the Himalayas into easterly winds across the Gangetic plains, and connect to agricultural rhythms, folk songs (Kajri, Biraha), and festivals.",
  },
  {
    id: "upsc-mains-2023-gs1-8",
    examId: "upsc",
    year: 2023,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Society",
    question: "Do you think marriage as a sacrament is losing its value in Modern India?",
    approachHint:
      "Examine rise of contractual/companionship views, delayed marriages, divorce rates, and live-in relationships alongside enduring rituals, family ties, and legal protections.",
  },
  {
    id: "upsc-mains-2023-gs1-9",
    examId: "upsc",
    year: 2023,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Society • Gender",
    question: "Explain why suicide among young women is increasing in Indian society.",
    approachHint:
      "Discuss NCRB trends, domestic violence and dowry harassment, early marriage pressures, mental health stigma, economic dependence, and academic/career stress.",
  },
  {
    id: "upsc-mains-2023-gs1-10",
    examId: "upsc",
    year: 2023,
    paper: "GS-I",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Society",
    question:
      "Child cuddling is now being replaced by mobile phones. Discuss its impact on the socialization of children.",
    approachHint:
      "Analyse reduced parent-child emotional bonding, delayed speech/empathy, screen addiction, cyber exposure, and nuclear-family caregiving pressures.",
  },
  {
    id: "upsc-mains-2023-gs1-11",
    examId: "upsc",
    year: 2023,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Ancient India & Culture",
    question:
      "What are the main features of Vedic society and religion? Do you think some of the features are still prevailing in Indian society?",
    approachHint:
      "Contrast Early and Later Vedic varna, patriarchy, pastoral-to-agrarian shift, yajnas, and Upanishadic philosophy; trace continuities in samskaras, endogamy, gotra, and Karma/Dharma.",
  },
  {
    id: "upsc-mains-2023-gs1-12",
    examId: "upsc",
    year: 2023,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Medieval India • Science & Society",
    question:
      "What were the major technological changes introduced during the Sultanate period? How did those technological changes influence the Indian society?",
    approachHint:
      "Cover Persian wheel (saqiya), spinning wheel (charkha), paper-making, lime mortar/true arch-dome, stirrup/horseshoe, and sericulture, and their impact on artisans and urbanisation.",
  },
  {
    id: "upsc-mains-2023-gs1-13",
    examId: "upsc",
    year: 2023,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Modern Indian History",
    question:
      "How did the colonial rule affect the tribals in India and what was the tribal response to the colonial oppression?",
    approachHint:
      "Detail forest laws, zamindari/diku exploitation, and loss of shifting cultivation; cite Santhal Hul, Munda Ulgulan, Kol, and Rampa rebellions.",
  },
  {
    id: "upsc-mains-2023-gs1-14",
    examId: "upsc",
    year: 2023,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Geography • Resources & Hazards",
    question:
      "Comment on the resource potentials of the long coastline of India and highlight the status of natural hazard preparedness in these areas.",
    approachHint:
      "Cover fisheries, ports/Sagarmala, offshore oil/gas, tidal/wind energy, and minerals; assess cyclone early warning (IMD/INCOIS), NCRMP, mangroves, and coastal erosion gaps.",
  },
  {
    id: "upsc-mains-2023-gs1-15",
    examId: "upsc",
    year: 2023,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Geography • Biogeography",
    question:
      "Identify and discuss the factors responsible for diversity of natural vegetation in India. Assess the significance of wildlife sanctuaries in rain forest regions of India.",
    approachHint:
      "Discuss latitude, altitude, monsoon rainfall gradient, soil, and topography; evaluate Western Ghats and Northeast rainforest sanctuaries for endemism and carbon sinks.",
  },
  {
    id: "upsc-mains-2023-gs1-16",
    examId: "upsc",
    year: 2023,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Society • Development",
    question: "Why did human development fail to keep pace with economic development in India?",
    approachHint:
      "Cite low public spending on health/education, jobless growth, informal sector dominance, gender/caste disparities, and nutrition/learning-outcome deficits.",
  },
  {
    id: "upsc-mains-2023-gs1-17",
    examId: "upsc",
    year: 2023,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Geography & Economy",
    question:
      "From being net food importer in 1960s, India has emerged as a net food exporter to the world. Provide reasons.",
    approachHint:
      "Highlight Green Revolution (HYV seeds, irrigation, MSP), White/Blue Revolutions, storage and logistics expansion, and export competitiveness in rice, sugar, and spices.",
  },
  {
    id: "upsc-mains-2023-gs1-18",
    examId: "upsc",
    year: 2023,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Society • Urbanisation",
    question:
      "Does urbanization lead to more segregation and/or marginalization of the poor in Indian metropolises?",
    approachHint:
      "Examine gated communities, slum evictions, rising housing costs, and spatial segregation alongside urban mobility, informal livelihoods, and welfare schemes like PMAY-U.",
  },
  {
    id: "upsc-mains-2023-gs1-19",
    examId: "upsc",
    year: 2023,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Society • Caste",
    question: "Why is caste identity in India both fluid and static?",
    approachHint:
      "Contrast static elements (endogamy, ritual hierarchy, social stigma) with fluid dynamics (Sanskritisation, political mobilisation, class mobility, and urban anonymity).",
  },
  {
    id: "upsc-mains-2023-gs1-20",
    examId: "upsc",
    year: 2023,
    paper: "GS-I",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Society",
    question: "Discuss the impact of post-liberal economy on ethnic identity and communalism.",
    approachHint:
      "Analyse post-1991 marketisation, regional migration anxieties, commodification of culture, uneven growth, and digital media polarisation.",
  },

  // GS-II (2023)
  {
    id: "upsc-mains-2023-gs2-1",
    examId: "upsc",
    year: 2023,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Polity • Judiciary",
    question:
      "“Constitutionally guaranteed judicial independence is a prerequisite of democracy.” Comment.",
    approachHint:
      "Cite Articles 50, 124(4), 112, 129, Basic Structure doctrine, and protection of Fundamental Rights against majoritarian or executive overreach.",
  },
  {
    id: "upsc-mains-2023-gs2-2",
    examId: "upsc",
    year: 2023,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Polity & Social Justice",
    question:
      "Who are entitled to receive free legal aid? Assess the role of National Legal Services Authority (NALSA) in rendering free legal aid in India.",
    approachHint:
      "Cite Article 39A and Section 12 of Legal Services Authorities Act 1987 (women, SC/ST, children, disabled, low-income); assess Lok Adalats, legal literacy, and quality gaps.",
  },
  {
    id: "upsc-mains-2023-gs2-3",
    examId: "upsc",
    year: 2023,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Polity • Local Governance",
    question:
      "“The states in India seem reluctant to empower urban local bodies both functionally as well as financially.” Comment.",
    approachHint:
      "Point to incomplete devolution of the 18 functions (12th Schedule), weak municipal tax base, delayed SFCs, parastatal overlap, and bureaucratic dominance over mayors.",
  },
  {
    id: "upsc-mains-2023-gs2-4",
    examId: "upsc",
    year: 2023,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Comparative Polity",
    question: "Compare and contrast the British and Indian approaches to Parliamentary sovereignty.",
    approachHint:
      "Contrast UK's unwritten constitution and supreme Parliament with India's written Constitution, federalism, Fundamental Rights, and judicial review.",
  },
  {
    id: "upsc-mains-2023-gs2-5",
    examId: "upsc",
    year: 2023,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Polity • Legislatures",
    question:
      "Discuss the role of Presiding Officers of state legislatures in maintaining order and impartiality in conducting legislative work and in facilitating best democratic practices.",
    approachHint:
      "Cite Articles 178–181, Tenth Schedule (anti-defection) adjudication, Kihoto Hollohan judgment, casting vote, and reforms for neutral Speakership.",
  },
  {
    id: "upsc-mains-2023-gs2-6",
    examId: "upsc",
    year: 2023,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Social Justice • HRD",
    question:
      "The crucial aspect of the development process has been the inadequate attention paid to Human Resource Development in India. Suggest measures that can address this inadequacy.",
    approachHint:
      "Cover NEP 2020 implementation, foundational literacy, healthcare spending (NHP target 2.5% GDP), industry-aligned skilling, and women's workforce participation.",
  },
  {
    id: "upsc-mains-2023-gs2-7",
    examId: "upsc",
    year: 2023,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Governance • Regulatory Bodies",
    question:
      "Discuss the role of the Competition Commission of India in containing the abuse of dominant position by the Multi-National Corporations in India. Refer to the recent decisions.",
    approachHint:
      "Cite Competition Act 2002 (Section 4), 2023 Amendment, and landmark CCI rulings on Google (Android/Play Store), MakeMyTrip/Oyo, or Amazon/Flipkart.",
  },
  {
    id: "upsc-mains-2023-gs2-8",
    examId: "upsc",
    year: 2023,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "Governance • e-Governance",
    question:
      "e-governance, as a critical tool of governance, has ushered in effectiveness, transparency and accountability in governments. What inadequacies hamper the enhancement of these features?",
    approachHint:
      "Discuss digital divide, low digital literacy, interoperability silos, cybersecurity/privacy concerns, legacy bureaucratic resistance, and grievance redressal delays.",
  },
  {
    id: "upsc-mains-2023-gs2-9",
    examId: "upsc",
    year: 2023,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "International Relations • SCO",
    question:
      "“Virus of Conflict is affecting the functioning of the SCO”. In the light of the above statement point out the role of India in mitigating problems.",
    approachHint:
      "Examine India-Pakistan/China friction, Afghanistan instability, and RATS counter-terrorism; highlight India's 2023 Presidency focus on SECURE, connectivity, and multilateralism.",
  },
  {
    id: "upsc-mains-2023-gs2-10",
    examId: "upsc",
    year: 2023,
    paper: "GS-II",
    marks: 10,
    wordLimit: 150,
    topic: "International Relations • Diaspora",
    question:
      "Indian diaspora has scaled new heights in the West. Describe its economic and political benefits for India.",
    approachHint:
      "Highlight remittances, FDI/tech transfer, global corporate leadership, soft power, and diplomatic lobbying (e.g., US-India civil nuclear deal, Quad support).",
  },
  {
    id: "upsc-mains-2023-gs2-11",
    examId: "upsc",
    year: 2023,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Constitution • Article 21",
    question:
      "“The Constitution of India is a living instrument with capabilities of enormous dynamism. It is a constitution made for a progressive society.” Illustrate with special reference to the expanding horizons of the right to life and personal liberty.",
    approachHint:
      "Trace A.K. Gopalan to Maneka Gandhi (Golden Triangle), and Article 21 expansion: dignity (Francis Coralie), livelihood (Olga Tellis), environment, privacy (Puttaswamy), and passive euthanasia.",
  },
  {
    id: "upsc-mains-2023-gs2-12",
    examId: "upsc",
    year: 2023,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Constitution • Gender Justice",
    question:
      "Explain the constitutional perspectives of Gender Justice with the help of relevant Constitutional Provisions and case laws.",
    approachHint:
      "Cite Articles 14, 15(3), 16, 21, 39(a)/(d), 42, 243D; illustrate with Vishaka, Shayara Bano, Sabarimala, Joseph Shine, and Navtej Singh Johar.",
  },
  {
    id: "upsc-mains-2023-gs2-13",
    examId: "upsc",
    year: 2023,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Polity • Federalism",
    question:
      "Account for the legal and political factors responsible for the reduced frequency of using Article 356 by the Union Governments since mid 1990s.",
    approachHint:
      "Discuss S.R. Bommai (1994) judicial review, Sarkaria/Punchhi Commissions, coalition politics, strong regional parties, and rise of Rajya Sabha checks.",
  },
  {
    id: "upsc-mains-2023-gs2-14",
    examId: "upsc",
    year: 2023,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Governance & Civil Society",
    question:
      "Discuss the contribution of civil society groups for women's effective and meaningful participation and representation in state legislatures in India.",
    approachHint:
      "Cover advocacy for Women's Reservation Bill, grassroots leadership training (PRIs to MLAs), voter mobilisation, policy watchdogs, and overcoming patriarchal barriers.",
  },
  {
    id: "upsc-mains-2023-gs2-15",
    examId: "upsc",
    year: 2023,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Polity • Federalism",
    question:
      "Explain the significance of the 101st Constitutional Amendment Act. To what extent does it reflect the accommodative spirit of federalism?",
    approachHint:
      "Explain GST's One Nation One Tax, Article 279A GST Council consensus mechanism, compensation cess, and tensions over fiscal autonomy.",
  },
  {
    id: "upsc-mains-2023-gs2-16",
    examId: "upsc",
    year: 2023,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Polity • Parliament",
    question:
      "Explain the structure of the Parliamentary Committee system. How far have the financial committees helped in the institutionalization of Indian Parliament?",
    approachHint:
      "Detail Standing vs Ad-hoc committees, DRSCs, and the three financial committees (PAC, Estimates, COPU) ensuring executive financial accountability.",
  },
  {
    id: "upsc-mains-2023-gs2-17",
    examId: "upsc",
    year: 2023,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Social Justice • Welfare",
    question:
      "“Development and welfare schemes for the vulnerable, by its nature, are discriminatory in approach.” Do you agree? Give reasons for your answer.",
    approachHint:
      "Distinguish positive discrimination/substantive equality (Articles 15(4), 16(4), 46) from exclusion errors, targeting leakages, and stigma; advocate universal + targeted balance.",
  },
  {
    id: "upsc-mains-2023-gs2-18",
    examId: "upsc",
    year: 2023,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "Social Justice • Education & Skills",
    question:
      "Skill development programmes have succeeded in increasing human resources supply to various sectors. In the context of the statement, analyse the linkages between education, skill and employment.",
    approachHint:
      "Connect school/higher education quality, vocationalisation (NEP 2020, Skill India), industry-academia alignment, apprenticeship, and formal job creation.",
  },
  {
    id: "upsc-mains-2023-gs2-19",
    examId: "upsc",
    year: 2023,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "International Relations • Geopolitics",
    question:
      "'The expansion and strengthening of NATO and a stronger US-Europe strategic partnership works well for India.' What is your opinion about this statement? Give reasons and examples to support your answer.",
    approachHint:
      "Weigh benefits (tech/defence cooperation, Indo-Pacific alignment) against risks (Russia-China axis deepening, strategic autonomy pressures, energy/sanctions friction).",
  },
  {
    id: "upsc-mains-2023-gs2-20",
    examId: "upsc",
    year: 2023,
    paper: "GS-II",
    marks: 15,
    wordLimit: 250,
    topic: "International Relations • Institutions",
    question:
      "“Sea is an important Component of the Cosmos.” Discuss in the light of the above statement the role of the International Maritime Organisation (IMO) in protecting environment and enhancing maritime safety and security.",
    approachHint:
      "Cite MARPOL, SOLAS, Ballast Water Convention, IMO 2050/Net-Zero shipping targets, anti-piracy efforts, and India's SAGAR and Green Voyage 2050 role.",
  },

  // GS-III (2023)
  {
    id: "upsc-mains-2023-gs3-1",
    examId: "upsc",
    year: 2023,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Economy • Manufacturing",
    question:
      "Faster economic growth requires increased share of the manufacturing sector in GDP, particularly of MSMEs. Comment on the present policies of the government in this regard.",
    approachHint:
      "Evaluate PLI, Make in India, CGTMSE, Udyam, PM Vishwakarma, and PM Gati Shakti alongside challenges like the 'missing middle', credit gaps, and logistics costs.",
  },
  {
    id: "upsc-mains-2023-gs3-2",
    examId: "upsc",
    year: 2023,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Indian Economy • Digitalisation",
    question:
      "What is the status of digitalization in the Indian economy? Examine the problems faced in this regard and suggest improvements.",
    approachHint:
      "Highlight DPI (UPI, Aadhaar, ONDC, DigiLocker) gains; examine rural-urban divide, MSME tech lag, cyber fraud, and data privacy; suggest digital literacy and DPDP implementation.",
  },
  {
    id: "upsc-mains-2023-gs3-3",
    examId: "upsc",
    year: 2023,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Agriculture • e-Technology",
    question:
      "How does e-Technology help farmers in production and marketing of agricultural produce? Explain it.",
    approachHint:
      "Cover precision farming, satellite/drone advisories, Soil Health Card, e-NAM, Kisan Suvidha, direct-to-consumer platforms, and transparent price discovery.",
  },
  {
    id: "upsc-mains-2023-gs3-4",
    examId: "upsc",
    year: 2023,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Agriculture • Land Reforms",
    question:
      "State the objectives and measures of land reforms in India. Discuss how land ceiling policy on landholding can be considered as an effective reform under economic criteria.",
    approachHint:
      "Outline intermediary abolition, tenancy reform, ceiling, and consolidation; evaluate ceiling's equity vs fragmentation trade-offs and modern land leasing/digitisation.",
  },
  {
    id: "upsc-mains-2023-gs3-5",
    examId: "upsc",
    year: 2023,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Science & Technology • AI",
    question:
      "Introduce the concept of Artificial Intelligence (AI). How does AI help clinical diagnosis? Do you perceive any threat to privacy of the individual in the use of AI in healthcare?",
    approachHint:
      "Explain ML/pattern recognition in radiology, pathology, and early screening; discuss sensitive health data breaches, algorithmic bias, and DPDP Act safeguards.",
  },
  {
    id: "upsc-mains-2023-gs3-6",
    examId: "upsc",
    year: 2023,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Science & Technology • Bioenergy",
    question:
      "Discuss several ways in which microorganisms can help in meeting the current fuel shortage.",
    approachHint:
      "Cover microbial bioethanol/butanol fermentation, algal biodiesel, biomethanation (CBG/SATAT), microbial fuel cells, and bio-hydrogen.",
  },
  {
    id: "upsc-mains-2023-gs3-7",
    examId: "upsc",
    year: 2023,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Disaster Management",
    question:
      "Dam failures are always catastrophic, especially on the downstream side, resulting in a colossal loss of life and property. Analyze the various causes of dam failures. Give two examples of large dam failures.",
    approachHint:
      "Analyse overtopping, foundation/seepage failure, seismic shocks, GLOFs, and poor maintenance; cite Machhu-II (1979) / Tiware (2019) / Derna (Libya 2023) or Banqiao (1975).",
  },
  {
    id: "upsc-mains-2023-gs3-8",
    examId: "upsc",
    year: 2023,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Environment • Marine Pollution",
    question: "What is oil pollution? What are its impacts on the marine ecosystem?",
    approachHint:
      "Explain tanker spills, ballast discharge, and offshore leaks; detail hypoxia, smothering of mangroves/corals, bioaccumulation, and fisheries/coastal livelihood damage.",
  },
  {
    id: "upsc-mains-2023-gs3-9",
    examId: "upsc",
    year: 2023,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Internal Security",
    question:
      "Winning of 'Hearts and Minds' in terrorism-affected areas is an essential step in restoring the trust of the population. Discuss the measures adopted by the Government in this respect as part of the conflict resolution in Jammu and Kashmir.",
    approachHint:
      "Discuss Operation Sadbhavana, Himayat/Udaan youth employment, grassroots Panchayat/DDC elections, infrastructure/tourism push, and community policing.",
  },
  {
    id: "upsc-mains-2023-gs3-10",
    examId: "upsc",
    year: 2023,
    paper: "GS-III",
    marks: 10,
    wordLimit: 150,
    topic: "Internal Security • Border Management",
    question:
      "The use of unmanned aerial vehicles (UAVs) by our adversaries across the borders to ferry arms/ammunitions, drugs, etc., is a serious threat to the internal security. Comment on the measures being taken to tackle this threat.",
    approachHint:
      "Cover Punjab/J&K narco-terror drone drops, BSF anti-drone radar/jammer deployment (D4 system), drone registration/NPNT norms, and local intelligence.",
  },
  {
    id: "upsc-mains-2023-gs3-11",
    examId: "upsc",
    year: 2023,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Economy • Employment",
    question:
      "Most of the unemployment in India is structural in nature. Examine the methodology adopted to compute unemployment in the country and suggest improvements.",
    approachHint:
      "Analyse skill mismatch and farm disguised unemployment; examine NSO PLFS (UPSS, CWS, CDS) limitations (1-hour rule, unpaid care work); suggest ILO underutilisation metrics & e-Shram/EPFO integration.",
  },
  {
    id: "upsc-mains-2023-gs3-12",
    examId: "upsc",
    year: 2023,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Indian Economy • Care Economy",
    question:
      "Distinguish between 'care economy' and 'monetized economy'. How can care economy be brought into monetized economy through women empowerment?",
    approachHint:
      "Contrast unpaid domestic/care work with GDP-measured market work; propose Time Use Surveys, crèches/elder-care infrastructure, formalised ASHA/anganwadi wages, and flexible work.",
  },
  {
    id: "upsc-mains-2023-gs3-13",
    examId: "upsc",
    year: 2023,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Agriculture • Cropping Pattern",
    question:
      "Explain the changes in cropping pattern in India in the context of changes in consumption pattern and marketing conditions.",
    approachHint:
      "Trace shift toward horticulture, oilseeds, pulses, and millets driven by rising protein/dietary demand, MSP/procurement distortions, e-NAM, FPOs, and cold-chain access.",
  },
  {
    id: "upsc-mains-2023-gs3-14",
    examId: "upsc",
    year: 2023,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Agriculture • WTO & Subsidies",
    question:
      "What are the direct and indirect subsidies provided to farm sector in India? Discuss the issues raised by the World Trade Organization (WTO) in relation to agricultural subsidies.",
    approachHint:
      "Distinguish PM-KISAN (direct) from fertiliser/power/irrigation/MSP (indirect); explain WTO Amber Box 10% de minimis breach, Peace Clause, and Public Stockholding debate.",
  },
  {
    id: "upsc-mains-2023-gs3-15",
    examId: "upsc",
    year: 2023,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Environment & Energy • EVs",
    question:
      "The adoption of electric vehicles is rapidly growing worldwide. How do electric vehicles contribute to reducing carbon emissions and what are the key benefits they offer compared to traditional combustion engine vehicles?",
    approachHint:
      "Discuss tailpipe emission elimination, grid-decarbonisation synergy, regenerative braking, lower running/maintenance costs, reduced oil imports, and FAME/PLI support.",
  },
  {
    id: "upsc-mains-2023-gs3-16",
    examId: "upsc",
    year: 2023,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Science & Technology • Space",
    question:
      "What is the main task of India's third moon mission which could not be achieved in its earlier mission? List the countries that have achieved this task. Introduce the subsystems in the spacecraft launched and explain the role of the 'Virtual Launch Control Centre' at the Vikram Sarabhai Space Centre which contributed to the successful launch from Sriharikota.",
    approachHint:
      "Cover soft landing near lunar south pole (achieved by USA, USSR, China, India), Propulsion/Vikram Lander/Pragyan Rover subsystems, and VSSC Virtual Launch Control Centre remote telemetry.",
  },
  {
    id: "upsc-mains-2023-gs3-17",
    examId: "upsc",
    year: 2023,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Environment • Wetlands",
    question:
      "Comment on the National Wetland Conservation Programme initiated by the Government of India and name a few India's wetlands of international importance included in the Ramsar Sites.",
    approachHint:
      "Discuss NWCP/NPCA objectives, Wetland Rules 2017, Amrit Dharohar, and key Ramsar sites (Chilika, Keoladeo, Loktak, Sundarbans, Vembanad, Wular).",
  },
  {
    id: "upsc-mains-2023-gs3-18",
    examId: "upsc",
    year: 2023,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Environment • Climate Change",
    question:
      "The Intergovernmental Panel on Climate Change (IPCC) has predicted a global sea level rise of about one metre by AD 2100. What would be its impact in India and the other countries in the Indian Ocean region?",
    approachHint:
      "Assess coastal megacity inundation (Mumbai, Kolkata, Chennai), Sundarbans salinisation, Maldives/island state submergence, climate refugees, and coastal economy losses.",
  },
  {
    id: "upsc-mains-2023-gs3-19",
    examId: "upsc",
    year: 2023,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Internal Security • Agencies",
    question:
      "What are the internal security challenges being faced by India? Give out the role of Central Intelligence and Investigative Agencies tasked to counter such threats.",
    approachHint:
      "Map cross-border terrorism, LWE, Northeast insurgency, cyber warfare, and narco-crime; detail IB, RAW, NIA, CBI, ED, NCB, and MAC coordination.",
  },
  {
    id: "upsc-mains-2023-gs3-20",
    examId: "upsc",
    year: 2023,
    paper: "GS-III",
    marks: 15,
    wordLimit: 250,
    topic: "Internal Security • Terror Financing",
    question:
      "Give out the major sources of terror funding in India and the efforts being made to curtail these sources. In the light of this, also discuss the aim and objective of the 'No Money for Terror (NMFT)' Conference recently held at New Delhi in November 2022.",
    approachHint:
      "Cover FICN, hawala, narco-terror, shell NGOs, crypto; cite UAPA, PMLA, NIA TFFC, FIU-IND, FATF; explain 3rd NMFT goals on global cooperation and virtual assets.",
  },

  // GS-IV (2023)
  {
    id: "upsc-mains-2023-gs4-1a",
    examId: "upsc",
    year: 2023,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Section A • Corporate Governance",
    question:
      "What do you understand by 'moral integrity' and 'professional efficiency' in the context of corporate governance in India? Illustrate with suitable examples.",
    approachHint:
      "Contrast ethical honesty/fiduciary trust (moral integrity) with competence/value creation (professional efficiency); contrast Satyam failure with Tata/Infosys governance.",
  },
  {
    id: "upsc-mains-2023-gs4-1b",
    examId: "upsc",
    year: 2023,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Section A • International Ethics",
    question:
      "'International aid' is an accepted form of helping 'resource-challenged' nations. Comment on 'ethics in contemporary international aid'. Support your answer with suitable examples.",
    approachHint:
      "Distinguish humanitarian/capacity-building aid (India's Vaccine Maitri, LoCs) from tied aid, debt-trap diplomacy, and conditionalities undermining sovereignty.",
  },
  {
    id: "upsc-mains-2023-gs4-2a",
    examId: "upsc",
    year: 2023,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Section A • Probity & Values",
    question:
      "“Corruption is the manifestation of the failure of core values in the society.” In your opinion, what measures can be adopted to uplift the core values in the society?",
    approachHint:
      "Link greed/materialism to value erosion; propose family/school value education, institutional transparency (DBT, RTI), role modelling, and social accountability.",
  },
  {
    id: "upsc-mains-2023-gs4-2b",
    examId: "upsc",
    year: 2023,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Section A • Work Culture",
    question:
      "In the context of work environment, differentiate between 'coercion' and 'undue influence' with suitable examples.",
    approachHint:
      "Contrast overt threat/intimidation (coercion, e.g., firing threat) with subtle misuse of authority/trust (undue influence, e.g., favouring a compliant subordinate).",
  },
  {
    id: "upsc-mains-2023-gs4-3a",
    examId: "upsc",
    year: 2023,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Section A • Moral Thinkers (Gandhi)",
    question:
      "Given below are three quotations of great thinkers. What do each of these quotations convey to you in the present context? (a) \"The simplest acts of kindness are by far more powerful than a thousand heads bowing in prayer.\" — Mahatma Gandhi",
    approachHint:
      "Emphasise practical compassion (Seva, Sarvodaya) over empty ritualism in public service, disaster relief, and everyday social empathy.",
  },
  {
    id: "upsc-mains-2023-gs4-3b",
    examId: "upsc",
    year: 2023,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Section A • Moral Thinkers (Nehru)",
    question:
      "Given below are three quotations of great thinkers. What do each of these quotations convey to you in the present context? (b) \"To awaken the people, it is the women who must be awakened. Once she is on the move, the family moves, the village moves, the nation moves.\" — Jawaharlal Nehru",
    approachHint:
      "Connect women's education, health, and economic/political agency (SHGs, Panchayats) to multiplier effects on family welfare and national progress.",
  },
  {
    id: "upsc-mains-2023-gs4-3c",
    examId: "upsc",
    year: 2023,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Section A • Moral Thinkers (Vivekananda)",
    question:
      "Given below are three quotations of great thinkers. What do each of these quotations convey to you in the present context? (c) \"Do not hate anybody, because that hatred that comes out from you must, in the long run, come back to you. If you love, that love will come back to you, completing the circle.\" — Swami Vivekananda",
    approachHint:
      "Apply to countering social polarisation, communal hatred, and workplace toxicity; highlight empathy and restorative harmony in governance.",
  },
  {
    id: "upsc-mains-2023-gs4-4a",
    examId: "upsc",
    year: 2023,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Section A • Emotional Intelligence",
    question:
      "“What really matters for success, character, happiness and lifelong achievements is a definite set of emotional skills – your EQ – not just purely cognitive abilities that are measured by conventional IQ tests.” Do you agree with this view? Give reasons in support of your answer.",
    approachHint:
      "Use Daniel Goleman's EQ pillars (self-awareness, empathy, social skills) alongside IQ; show why civil servants and leaders need both.",
  },
  {
    id: "upsc-mains-2023-gs4-4b",
    examId: "upsc",
    year: 2023,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Section A • Ethical Reasoning",
    question: "Differentiate 'moral intuition' from 'moral reasoning' with suitable examples.",
    approachHint:
      "Contrast fast, gut-level moral judgment (moral intuition) with deliberative principle-based analysis (moral reasoning), noting bias risks in intuition.",
  },
  {
    id: "upsc-mains-2023-gs4-5a",
    examId: "upsc",
    year: 2023,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Section A • Conscience & Law",
    question:
      "Is conscience a more reliable guide when compared to laws, rules and regulations in the context of ethical decision-making? Discuss.",
    approachHint:
      "Balance law's objectivity and accountability with conscience's role in grey areas or unjust laws (Gandhi's civil disobedience); warn against subjective bias.",
  },
  {
    id: "upsc-mains-2023-gs4-5b",
    examId: "upsc",
    year: 2023,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Section A • Probity in Governance",
    question:
      "'Probity is essential for an effective system of governance and socio-economic development.' Discuss.",
    approachHint:
      "Link integrity, transparency, and zero-tolerance for corruption to investor trust, efficient welfare delivery, and institutional legitimacy.",
  },
  {
    id: "upsc-mains-2023-gs4-6a",
    examId: "upsc",
    year: 2023,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Section A • Moral Thinkers",
    question:
      "What were the major teachings of Guru Nanak? Explain their relevance in the contemporary world.",
    approachHint:
      "Discuss Ik Onkar (equality), Kirat Karo (honest labour), Vand Chhako (sharing/langar), Naam Japo, and anti-caste/gender equality in today's divisive world.",
  },
  {
    id: "upsc-mains-2023-gs4-6b",
    examId: "upsc",
    year: 2023,
    paper: "GS-IV",
    marks: 10,
    wordLimit: 150,
    topic: "Section A • Social Capital",
    question: "Explain the term social capital. How does it enhance good governance?",
    approachHint:
      "Define trust, norms, and civic networks (Putnam); show how SHGs, gram sabhas, and community trust lower transaction costs and improve compliance.",
  },
  {
    id: "upsc-mains-2023-gs4-7",
    examId: "upsc",
    year: 2023,
    paper: "GS-IV",
    marks: 20,
    wordLimit: 250,
    topic: "Section B • Case Study (Banking & Integrity)",
    question:
      "You are working as an executive in a nationalised bank for several years. One day, a close colleague confides in you that her father is suffering from heart disease and needs immediate surgery costing about ₹10 lakh, and she has no insurance or resources. Later, she informs you that the branch manager kindly facilitated the release of ₹10 lakh from a dormant account on a confidential understanding that she would repay it in instalments. (a) What are the ethical issues involved? (b) Evaluate the behaviour of the bank manager from an ethical point of view. (c) How would you react to the situation?",
    approachHint:
      "Identify fiduciary breach, unauthorised diversion of customer funds, and misplaced compassion vs rule of law; recommend reporting internally while helping colleague via legitimate loans/crowdfunding.",
  },
  {
    id: "upsc-mains-2023-gs4-8",
    examId: "upsc",
    year: 2023,
    paper: "GS-IV",
    marks: 20,
    wordLimit: 250,
    topic: "Section B • Case Study (Disaster & Protocol)",
    question:
      "A midnight landslide in a remote mountain hamlet 60 km from Uttarkashi causes massive destruction. As District Magistrate, you rush with a medical team, police, and NGOs. A man pleads for urgent help for his pregnant wife in labour losing heavy blood; the medical team says she needs an immediate blood transfusion. The ambulance has blood bags and kits and volunteers are ready to donate on the spot, but official protocols require blood to be procured only through a recognised blood bank, splitting the team. (a) What are the ethical dilemmas faced by the DM? (b) Evaluate the options available to the DM. Which course of action should be adopted, and why?",
    approachHint:
      "Balance right to life (Article 21) and medical urgency against procedural safety; verify cross-matching/screening under doctor supervision, document emergency exception, or arrange fastest air/ambulance blood bank backup.",
  },
  {
    id: "upsc-mains-2023-gs4-9",
    examId: "upsc",
    year: 2023,
    paper: "GS-IV",
    marks: 20,
    wordLimit: 250,
    topic: "Section B • Case Study (Work-Life Balance)",
    question:
      "Rashika, a Joint Secretary working long hours, juggles high professional demands with caring for her two young children (aged 5 and 3) while her husband is frequently out of town. Late Saturday evening, her superior asks her to prepare a detailed note for a ministry meeting, forcing her to work through Sunday. Reflecting on missing key moments with her children, she wonders where to draw the line between work ethics and personal well-being. (a) Discuss the ethical issues involved in this case. (b) Briefly describe at least four laws enacted by the Government to provide a healthy, safe and equitable working environment for women. (c) Imagine you are in a similar situation; what suggestions would you make to mitigate such working conditions?",
    approachHint:
      "Cover organisational empathy, burnout, and gender equity; cite Maternity Benefit Act, POSH Act, Equal Remuneration/Code on Wages, Factories Act; suggest delegation, flexible hours, and crèche support.",
  },
  {
    id: "upsc-mains-2023-gs4-10",
    examId: "upsc",
    year: 2023,
    paper: "GS-IV",
    marks: 20,
    wordLimit: 250,
    topic: "Section B • Case Study (Politicisation & Bribery)",
    question:
      "Vinod, an upright IAS officer facing his sixth transfer in three years, is posted as Managing Director of the State Road Transport Corporation. The Corporation's Chairman is a powerful politician close to the Chief Minister. An opposition Board Member hands Vinod documents and a video showing the Chairman demanding a bribe for a major tyre-supply order, urging him to expose the Chairman with promises of future career favours. (a) As a conscientious civil servant, evaluate the options available to Vinod. (b) In light of the case, comment upon the ethical issues that arise due to the politicisation of bureaucracy.",
    approachHint:
      "Avoid becoming a partisan pawn while upholding anti-corruption duty: verify authenticity, cancel/pause tainted tender, refer to Vigilance/Lokayukta/Chief Secretary through official channels; critique neutral-bureaucracy erosion.",
  },
  {
    id: "upsc-mains-2023-gs4-11",
    examId: "upsc",
    year: 2023,
    paper: "GS-IV",
    marks: 20,
    wordLimit: 250,
    topic: "Section B • Case Study (Workplace Harassment)",
    question:
      "You are appointed as Additional Director General of the Central Public Works Department (CPWD). The retiring Chief Architect feels insecure about Seema, a newly joined UK-trained Senior Architect whose innovative suggestions cut project completion time, leading to passive-aggressive behaviour, public humiliation, and harassment by the Chief Architect, leaving Seema contemplating resignation. (a) What are the ethical issues involved in the above case? (b) What are the options available to you in order to complete the project as well as to retain Seema in the organization? (c) What would be your response to Seema's predicament and what measures would you institute to prevent such occurrences?",
    approachHint:
      "Address workplace bullying, ego/insecurity, meritocracy, and gender sensitivity; counsel Chief Architect, reassign reporting lines, protect Seema's contributions, and institute grievance/mentoring mechanisms.",
  },
  {
    id: "upsc-mains-2023-gs4-12",
    examId: "upsc",
    year: 2023,
    paper: "GS-IV",
    marks: 20,
    wordLimit: 250,
    topic: "Section B • Case Study (Social Media Ethics)",
    question:
      "You hold a responsible government position. Your 11-year-old son becomes withdrawn after being cyber-bullied and mocked by classmates on a WhatsApp group. Later, a manipulated one-sided video goes viral on social media falsely accusing you and your family of physically bullying children on a sports field. Following a junior's advice, you post a counter-video. (a) Based on the above case study, discuss the ethical issues involved in the use of social media. (b) Discuss the pros and cons of using social media by you to put across the facts to counter the fake propaganda against your family.",
    approachHint:
      "Examine cyber-bullying, child privacy, viral misinformation, and public servant restraint; weigh immediate fact-clarification against escalating trial-by-social-media instead of legal/school remedies.",
  },

  // Essay (2023)
  {
    id: "upsc-mains-2023-essay-1",
    examId: "upsc",
    year: 2023,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section A • Philosophy & Dialectics",
    question: "Thinking is like a game, it does not begin unless there is an opposite team.",
    approachHint:
      "Explore dialectics (thesis–antithesis–synthesis), scientific falsifiability, democratic dissent, constitutional debates, and personal growth through constructive disagreement.",
  },
  {
    id: "upsc-mains-2023-essay-2",
    examId: "upsc",
    year: 2023,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section A • Decision Making",
    question: "Visionary decision-making happens at the intersection of intuition and logic.",
    approachHint:
      "Synthesise analytical data/rationality (logic) with experience-honed foresight and empathy (intuition) across governance, science, entrepreneurship, and ethics.",
  },
  {
    id: "upsc-mains-2023-essay-3",
    examId: "upsc",
    year: 2023,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section A • Exploration & Purpose",
    question: "Not all who wander are lost.",
    approachHint:
      "Discuss non-linear paths in discovery, art, spiritual quests, career experimentation, and societal evolution where exploration creates meaning beyond rigid templates.",
  },
  {
    id: "upsc-mains-2023-essay-4",
    examId: "upsc",
    year: 2023,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section A • Creativity & Wonder",
    question:
      "Inspiration for creativity springs from the effort to look for the magical in the mundane.",
    approachHint:
      "Show how everyday curiosity sparks scientific breakthroughs (Newton, Raman), literature, frugal innovation, and empathetic governance.",
  },
  {
    id: "upsc-mains-2023-essay-5",
    examId: "upsc",
    year: 2023,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section B • Gender & Conditioning",
    question:
      "Girls are weighed down by restrictions, boys with demands — two equally harmful disciplines.",
    approachHint:
      "Examine how patriarchal gender conditioning harms both women (curtailed agency) and men (toxic stoicism, provider burden); argue for egalitarian upbringing.",
  },
  {
    id: "upsc-mains-2023-essay-6",
    examId: "upsc",
    year: 2023,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section B • Mathematics & Aesthetics",
    question: "Mathematics is the music of reason.",
    approachHint:
      "Connect pattern, symmetry, abstraction, and harmony in mathematics (Aryabhata, Ramanujan, Bach) with nature, computing, and rational clarity.",
  },
  {
    id: "upsc-mains-2023-essay-7",
    examId: "upsc",
    year: 2023,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section B • Justice & Welfare",
    question: "A society that has more justice is a society that needs less charity.",
    approachHint:
      "Contrast structural rights-based justice (Ambedkar, Rawls, constitutional entitlements) with paternalistic charity; show how equity reduces dependency.",
  },
  {
    id: "upsc-mains-2023-essay-8",
    examId: "upsc",
    year: 2023,
    paper: "Essay",
    marks: 125,
    wordLimit: 1000,
    topic: "Section B • Education & Wisdom",
    question:
      "Education is what remains after one has forgotten what one has learned in school.",
    approachHint:
      "Distinguish rote memorisation from character, critical thinking, adaptability, and lifelong ethical learning (NEP 2020, Tagore, Einstein).",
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
