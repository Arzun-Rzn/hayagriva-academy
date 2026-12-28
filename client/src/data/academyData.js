export const ACADEMY_INFO = {
  name: "Hayagriva Academy",
  tagline: "Structured preparation for India's competitive examinations",
  email: "hello@hayagrivaacademy.in",
  phone: "+91 40 2345 6789",
  address: "2nd Floor, Vidya Arcade, Begumpet, Hyderabad, Telangana 500016",
  hours: "Mon–Sat, 7:00 AM – 8:30 PM IST",
  youtubeHandle: "@HayagrivaAcademy",
  youtubeUrl: "https://www.youtube.com/@HayagrivaAcademy",
  whatsappNote: "Doubt desk & batch alerts via official notice board",
};

export const TARGET_EXAMS = [
  {
    id: "ssc",
    code: "SSC",
    name: "SSC CGL, CHSL, MTS & GD",
    category: "Central Govt",
    level: "Graduate & 10+2",
    focus: "Speed Maths, Tier-1/Tier-2 Reasoning, Grammar & Static GK",
    summary: "High-frequency quantitative shortcuts, error-spotting drills, and previous-year paper analysis.",
  },
  {
    id: "upsc",
    code: "UPSC",
    name: "UPSC CSE (Prelims & CSAT)",
    category: "Civil Services",
    level: "Graduate",
    focus: "NCERT Foundation, Polity, Modern History, Geography & Comprehension",
    summary: "Concept-first General Studies mapping paired with CSAT passage and logical-set practice.",
  },
  {
    id: "rrb",
    code: "RRB",
    name: "RRB NTPC, ALP & Group D",
    category: "Railways",
    level: "10th, 12th & Graduate",
    focus: "Arithmetic, Non-Verbal Reasoning, General Science & Current Affairs",
    summary: "Accuracy-focused CBT practice with emphasis on physics/chemistry basics and tables.",
  },
  {
    id: "bank",
    code: "BANK",
    name: "IBPS & SBI PO / Clerk",
    category: "Banking",
    level: "Graduate",
    focus: "Data Interpretation, Puzzles, Banking Awareness & Editorial Reading",
    summary: "Timed sectional stamina for seating arrangements, DI sets, and descriptive/objective English.",
  },
  {
    id: "fci",
    code: "FCI",
    name: "FCI Manager & Assistant Grade III",
    category: "PSU & Food Corp",
    level: "Graduate",
    focus: "Quantitative Aptitude, Reasoning, English & Agriculture/General Studies",
    summary: "Balanced coverage of core aptitude plus India's food security, geography, and economy notes.",
  },
  {
    id: "state-defence",
    code: "STATE / DEFENCE",
    name: "State PSC, CDS & CAPF",
    category: " allied Exams",
    level: "Graduate",
    focus: "Polity, Modern History, Map Work, Arithmetic & English",
    summary: "Shared-syllabus modules so one strong GS and aptitude base covers multiple notifications.",
  },
];

export const SUBJECTS = [
  {
    id: "arithmetic-maths",
    title: "Arithmetic & Maths",
    badge: "Quant",
    summary: "Number sense, ratio-proportion logic, arithmetic word problems, and core algebra/geometry.",
    topics: [
      "Percentage & Profit-Loss",
      "Ratio, Proportion & Mixture",
      "Time, Speed & Distance",
      "Time & Work / Pipes",
      "Simple & Compound Interest",
      "Mensuration & Geometry",
      "Data Interpretation",
    ],
  },
  {
    id: "reasoning",
    title: "Reasoning",
    badge: "Logic",
    summary: "Analytical puzzles, verbal deductions, and visual pattern recognition under strict timers.",
    topics: [
      "Analogy & Classification",
      "Syllogism & Statements",
      "Blood Relations & Direction",
      "Coding-Decoding & Series",
      "Seating Arrangement & Puzzles",
      "Venn Diagrams",
      "Non-Verbal Figures",
    ],
  },
  {
    id: "english",
    title: "English",
    badge: "Verbal",
    summary: "Rule-backed grammar, root-word vocabulary, cloze tests, and para-jumble comprehension.",
    topics: [
      "Parts of Speech & Tenses",
      "Subject-Verb Agreement",
      "Error Spotting & Sentence Improvement",
      "Synonyms, Antonyms & Idioms",
      "Active-Passive & Narration",
      "Cloze Test & Para-Jumbles",
      "Reading Comprehension",
    ],
  },
  {
    id: "general-awareness",
    title: "General Awareness (GS)",
    badge: "GS & GK",
    summary: "Integrated General Studies covering statutory institutions, maps, timelines, science, and static facts.",
    subSections: [
      {
        name: "Geography",
        topics: ["Indian Physiography & Rivers", "Monsoon & Climate", "Soils, Crops & Minerals", "World Maps & Straits"],
      },
      {
        name: "History",
        topics: ["Indus Valley & Vedic Age", "Mauryan & Gupta Empires", "Delhi Sultanate & Mughals", "Indian National Movement"],
      },
      {
        name: "Polity",
        topics: ["Preamble & Fundamental Rights", "Parliament & State Legislatures", "Judiciary & Federalism", "Constitutional Bodies"],
      },
      {
        name: "Science",
        topics: ["Physics Units, Light & Electricity", "Chemistry Acids, Metals & Reactions", "Human Physiology & Nutrition", "Diseases & Immunity"],
      },
      {
        name: "Economy & Environment",
        topics: ["RBI, Inflation & Budgeting", "National Parks & Biosphere Reserves", "Schemes & Census"],
      },
      {
        name: "Miscellaneous",
        topics: ["Awards & Honours", "Books & Authors", "Headquarters & Organisations", "Important Days & Sports"],
      },
    ],
  },
];

export const PILLARS = [
  {
    title: "One Syllabus, Many Exams",
    detail: "Map shared topics across SSC, RRB, FCI, Banking, and State tests instead of restarting from zero.",
  },
  {
    title: "Concept Before Shortcuts",
    detail: "Learn why a formula or constitutional article works before memorizing tricks for mock tests.",
  },
  {
    title: "Topic-Wise Question Banks",
    detail: "Filterable sub-topics in Maths, Reasoning, English, and GS so weak areas get targeted drills.",
  },
  {
    title: "Free YouTube Revision Tracks",
    detail: "Short marathon classes and PYQ breakdowns linked directly to our official channel.",
  },
];

export const YOUTUBE_PLAYLISTS = [
  {
    id: "yt-quant",
    title: "Arithmetic Marathon — Percentage to CI",
    examTag: "SSC · RRB · FCI",
    duration: "18 Sessions",
    url: "https://www.youtube.com/@HayagrivaAcademy",
    note: "Board-style derivations followed by exam-level sets.",
  },
  {
    id: "yt-polity",
    title: "Indian Polity Capsule — Articles & Amendments",
    examTag: "UPSC · SSC · State PSC",
    duration: "12 Sessions",
    url: "https://www.youtube.com/@HayagrivaAcademy",
    note: "Flowcharts for Parliament, writs, and commissions.",
  },
  {
    id: "yt-reasoning",
    title: "Puzzles, Syllogism & Seating Lab",
    examTag: "Bank · RRB · SSC",
    duration: "15 Sessions",
    url: "https://www.youtube.com/@HayagrivaAcademy",
    note: "Elimination methods that cut guesswork.",
  },
  {
    id: "yt-gs-misc",
    title: "Static GK & Science Quick Notes",
    examTag: "All Exams",
    duration: "10 Sessions",
    url: "https://www.youtube.com/@HayagrivaAcademy",
    note: "High-yield tables for rivers, vitamins, and organisations.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Karthik Reddy",
    exam: "SSC CGL Aspirant",
    quote: "Having GS broken into Polity, Geography, and Miscellaneous checklists kept my evening revision focused.",
  },
  {
    name: "Ananya Nair",
    exam: "IBPS PO Candidate",
    quote: "Pairing Arithmetic basics with Reasoning puzzle drills made switching between mock sections much calmer.",
  },
  {
    name: "Farhan Siddiqui",
    exam: "RRB NTPC & FCI Tracker",
    quote: "The overlapping-syllabus view saved me from buying five disconnected study plans.",
  },
];