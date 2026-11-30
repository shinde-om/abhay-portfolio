/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  YOUR PORTFOLIO CONTENT LIVES HERE.
 *  Everything on the site is generated from this one file — edit the values
 *  below and the terminal, charts, tables and ticker update automatically.
 *
 *  Everything currently filled in is SAMPLE DATA. Replace it with your own,
 *  then set `isSample: false` to remove the "SAMPLE DATA" badge.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type MilestoneKind = "work" | "edu" | "skill" | "award";

export interface Milestone {
  /** YYYY-MM or YYYY-MM-DD */
  date: string;
  /**
   * Your "career index" level at this point. Start around 100 and raise it
   * for every step forward. It's a storytelling device, not a real price —
   * bigger jumps for bigger moments (first job, a degree, a big win).
   */
  value: number;
  label: string;
  kind: MilestoneKind;
}

export interface Experience {
  company: string;
  role: string;
  type: "Full-time" | "Internship" | "Part-time" | "Freelance" | "Leadership";
  /** YYYY-MM */
  start: string;
  /** YYYY-MM, or null if this is your current role */
  end: string | null;
  location: string;
  summary: string;
  bullets: string[];
  tags: string[];
  /** One headline number for the role, shown like a stock's return */
  metric?: { label: string; value: string };
}

export interface Education {
  school: string;
  degree: string;
  field: string;
  start: string;
  end: string | null;
  grade: string;
  location: string;
  coursework: string[];
  highlights: string[];
}

export interface Skill {
  name: string;
  category: string;
  /** 0–100, how strong you are today */
  level: number;
  /** Year you started */
  since: number;
  /** Proficiency over time, oldest → newest (any length ≥ 2). Drives the sparkline. */
  history: number[];
}

export interface Project {
  name: string;
  /** 3–5 letter "ticker" for the project */
  ticker: string;
  tagline: string;
  description: string;
  tags: string[];
  metric?: { label: string; value: string };
  link?: string;
  year: number;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  status: "Completed" | "In progress";
}

export interface NewsItem {
  date: string;
  headline: string;
  tag: string;
}

export const profile = {
  isSample: true,

  // ── Identity ──────────────────────────────────────────────────────────────
  name: "Abhay",
  fullName: "Abhay",
  ticker: "ABHY",
  exchange: "CAREER",
  /**
   * Optional headshot shown next to your name. Put a square photo in /public
   * (e.g. public/photo.jpg) and set this to "/photo.jpg". Empty = show the logo mark.
   */
  photo: "",
  headline: "Aspiring finance professional — equity research, valuation & markets",
  location: "Mumbai, India",
  status: "Open to opportunities",
  /** Shown on the "Get in touch" card */
  availability: "From January 2027",
  openTo: ["Full-time", "Internship", "Project"],
  relocation: "Open to relocation",
  summary:
    "Business student building a career in finance. I like taking a company, its annual report and a hard question — and turning them into a clear, defensible investment view. Currently focused on equity research, valuation and how businesses actually make money.",

  /**
   * "Analyst view" card on the overview page — a playful self-assessment.
   * buy + hold + sell should add up to 100.
   */
  consensus: {
    rating: "Strong buy",
    buy: 90,
    hold: 10,
    sell: 0,
    note: "Consistent compounding in skills, ownership and curiosity.",
  },

  // ── Links ─────────────────────────────────────────────────────────────────
  links: {
    email: "hello@example.com",
    linkedin: "https://www.linkedin.com/in/your-handle",
    /** Put your resume PDF in /public and reference it like "/resume.pdf" */
    resume: "/resume.pdf",
  },

  // ── Career index (the progression chart) ──────────────────────────────────
  /** How "market-like" the line between milestones looks. 0 = smooth curve. */
  chartVolatility: 0.018,
  milestones: [
    { date: "2021-07", value: 100, label: "Started B.Com (Hons) in Finance", kind: "edu" },
    { date: "2021-12", value: 108, label: "Joined the college Finance & Investment Club", kind: "work" },
    { date: "2022-05", value: 117, label: "Completed NISM Equity Derivatives certification", kind: "skill" },
    { date: "2022-08", value: 112, label: "Semester exams dip — rebuilt study system", kind: "edu" },
    { date: "2022-12", value: 131, label: "Won inter-college stock pitch competition", kind: "award" },
    { date: "2023-05", value: 149, label: "Summer intern — Equity Research, Northbridge Capital", kind: "work" },
    { date: "2023-09", value: 158, label: "Completed Financial Modelling & Valuation course", kind: "skill" },
    { date: "2024-01", value: 176, label: "Elected President, Finance & Investment Club", kind: "work" },
    { date: "2024-06", value: 198, label: "Analyst intern — Corporate Finance, Meridian Advisors", kind: "work" },
    { date: "2024-11", value: 214, label: "Passed CFA Level I", kind: "award" },
    { date: "2025-06", value: 238, label: "Graduated B.Com (Hons) — First Class with Distinction", kind: "edu" },
    { date: "2025-08", value: 262, label: "Joined Arcadia Securities as Research Associate", kind: "work" },
    { date: "2026-05", value: 281, label: "Initiated coverage on 4 mid-cap companies", kind: "work" },
    { date: "2026-11", value: 296, label: "Preparing for CFA Level II", kind: "skill" },
  ] as Milestone[],

  // ── Experience ────────────────────────────────────────────────────────────
  experience: [
    {
      company: "Arcadia Securities",
      role: "Research Associate — Equities",
      type: "Full-time",
      start: "2025-08",
      end: null,
      location: "Mumbai",
      summary:
        "Support the lead analyst covering Indian mid-cap industrials and consumer names.",
      bullets: [
        "Built and maintain 3-statement models for 6 companies under coverage.",
        "Co-authored 4 initiation reports and 20+ quarterly result updates.",
        "Joined management calls and site visits; wrote the takeaways notes for clients.",
      ],
      tags: ["Equity Research", "DCF", "Excel", "Client Notes"],
      metric: { label: "Reports published", value: "24" },
    },
    {
      company: "Meridian Advisors",
      role: "Analyst Intern — Corporate Finance",
      type: "Internship",
      start: "2024-06",
      end: "2024-08",
      location: "Mumbai",
      summary: "Worked on valuation and pitch materials for two sell-side mandates.",
      bullets: [
        "Prepared trading and transaction comparables for a ₹1,200 Cr mandate.",
        "Drafted sections of the information memorandum and teaser.",
      ],
      tags: ["Valuation", "Comps", "PowerPoint"],
      metric: { label: "Live mandates", value: "2" },
    },
    {
      company: "Finance & Investment Club",
      role: "President",
      type: "Leadership",
      start: "2024-01",
      end: "2025-05",
      location: "College",
      summary: "Led a 40-member student club running a paper portfolio and speaker series.",
      bullets: [
        "Grew membership from 18 to 40 and launched a weekly market-wrap newsletter.",
        "Paper portfolio returned 14.2% vs Nifty 50 at 9.8% over the tenure.",
      ],
      tags: ["Leadership", "Portfolio Mgmt"],
      metric: { label: "Portfolio alpha", value: "+4.4%" },
    },
    {
      company: "Northbridge Capital",
      role: "Summer Intern — Equity Research",
      type: "Internship",
      start: "2023-05",
      end: "2023-07",
      location: "Remote",
      summary: "Supported sector research on Indian private banks.",
      bullets: [
        "Tracked asset-quality metrics across 8 banks and built a peer dashboard.",
        "Wrote a sector primer used for onboarding new analysts.",
      ],
      tags: ["Banking", "Research", "Excel"],
    },
  ] as Experience[],

  // ── Academics ─────────────────────────────────────────────────────────────
  education: [
    {
      school: "University of Mumbai — Example College",
      degree: "B.Com (Hons)",
      field: "Finance",
      start: "2021-07",
      end: "2025-06",
      grade: "8.7 / 10 CGPA",
      location: "Mumbai",
      coursework: [
        "Corporate Finance",
        "Financial Statement Analysis",
        "Investment Analysis & Portfolio Mgmt",
        "Derivatives",
        "Econometrics",
        "Financial Accounting",
      ],
      highlights: [
        "First Class with Distinction",
        "Dean's list — 3 semesters",
        "Final-year thesis: momentum effects in Nifty 500 stocks",
      ],
    },
    {
      school: "Example Senior Secondary School",
      degree: "Class XII (CBSE)",
      field: "Commerce with Mathematics",
      start: "2019-04",
      end: "2021-03",
      grade: "94.2%",
      location: "Mumbai",
      coursework: ["Accountancy", "Economics", "Mathematics", "Business Studies"],
      highlights: ["School topper in Economics"],
    },
  ] as Education[],

  /** Semester-wise grades for the academics chart. */
  gradeScale: 10,
  semesters: [
    { term: "Sem 1", gpa: 8.1 },
    { term: "Sem 2", gpa: 8.4 },
    { term: "Sem 3", gpa: 7.9 },
    { term: "Sem 4", gpa: 8.6 },
    { term: "Sem 5", gpa: 8.9 },
    { term: "Sem 6", gpa: 9.1 },
    { term: "Sem 7", gpa: 9.0 },
    { term: "Sem 8", gpa: 9.4 },
  ],

  certifications: [
    { name: "CFA Level I", issuer: "CFA Institute", date: "2024-11", status: "Completed" },
    { name: "CFA Level II", issuer: "CFA Institute", date: "2027-05", status: "In progress" },
    { name: "Equity Derivatives (Series VIII)", issuer: "NISM", date: "2022-05", status: "Completed" },
    { name: "Financial Modeling & Valuation", issuer: "CFI", date: "2023-03", status: "Completed" },
  ] as Certification[],

  // ── Skills ("holdings") ───────────────────────────────────────────────────
  skills: [
    { name: "Financial Modelling", category: "Finance", level: 88, since: 2022, history: [20, 35, 52, 70, 81, 88] },
    { name: "Valuation (DCF, Comps)", category: "Finance", level: 84, since: 2022, history: [15, 30, 48, 66, 78, 84] },
    { name: "Equity Research", category: "Finance", level: 80, since: 2023, history: [10, 25, 55, 72, 80] },
    { name: "Excel", category: "Tools", level: 90, since: 2021, history: [40, 55, 70, 80, 86, 90] },
    { name: "Market & Industry Research", category: "Business", level: 79, since: 2022, history: [20, 42, 60, 72, 79] },
    { name: "Business Strategy", category: "Business", level: 72, since: 2022, history: [15, 34, 52, 65, 72] },
    { name: "Bloomberg / Capitaline", category: "Tools", level: 70, since: 2023, history: [15, 40, 58, 70] },
    { name: "Accounting (Ind AS)", category: "Finance", level: 82, since: 2021, history: [30, 50, 64, 74, 79, 82] },
    { name: "Written Communication", category: "Soft skills", level: 85, since: 2021, history: [50, 60, 68, 76, 82, 85] },
    { name: "Presenting & Pitching", category: "Soft skills", level: 78, since: 2022, history: [35, 48, 62, 72, 78] },
  ] as Skill[],

  // ── Projects ──────────────────────────────────────────────────────────────
  projects: [
    {
      name: "Mid-cap Initiation: Example Industries",
      ticker: "EXIN",
      tagline: "Full initiation report with a 3-statement model and DCF",
      description:
        "40-page equity research report with industry analysis, a 5-year forecast model, DCF and relative valuation, ending in a BUY call.",
      tags: ["Equity Research", "DCF", "Excel"],
      metric: { label: "Implied upside", value: "+27%" },
      year: 2025,
    },
    {
      name: "Market Entry Strategy: D2C Coffee Brand",
      ticker: "MKTE",
      tagline: "Case competition — national finalist",
      description:
        "Sized the Indian specialty-coffee market, built a unit-economics model and recommended a tier-2 city launch plan to a panel of industry judges.",
      tags: ["Strategy", "Market Sizing", "Unit Economics"],
      metric: { label: "Finish", value: "Top 3 / 120 teams" },
      year: 2024,
    },
    {
      name: "Stock Pitch: Indian Private Bank",
      ticker: "PTCH",
      tagline: "Winning pitch at the inter-college stock pitch competition",
      description:
        "Long thesis on a mid-sized private bank built on deposit franchise strength and improving asset quality, with a peer-relative valuation.",
      tags: ["Banking", "Valuation", "Pitching"],
      metric: { label: "Result", value: "1st place" },
      year: 2022,
    },
    {
      name: "Bank Asset-Quality Tracker",
      ticker: "BAQT",
      tagline: "Peer dashboard for GNPA/NNPA across Indian private banks",
      description:
        "Excel dashboard comparing asset-quality and profitability metrics across 8 private banks, updated quarterly.",
      tags: ["Banking", "Excel"],
      year: 2023,
    },
  ] as Project[],

  // ── News feed (shown on the overview page) ────────────────────────────────
  news: [
    { date: "2026-11", headline: "Started CFA Level II preparation; exam window May 2027", tag: "CERT" },
    { date: "2026-05", headline: "Co-authored initiation on 4 mid-cap industrials", tag: "WORK" },
    { date: "2025-08", headline: "Joins Arcadia Securities as Research Associate", tag: "WORK" },
    { date: "2025-06", headline: "Graduates with First Class with Distinction", tag: "EDU" },
    { date: "2024-11", headline: "Clears CFA Level I on first attempt", tag: "CERT" },
    { date: "2022-12", headline: "Wins inter-college stock pitch competition", tag: "AWARD" },
  ] as NewsItem[],
};

export type Profile = typeof profile;
