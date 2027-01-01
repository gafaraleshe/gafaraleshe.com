/*
 * The CV, as data. The home page renders it and /cv.pdf (app/cv.pdf/route.ts)
 * typesets it, so editing this file updates both on the next deploy.
 *
 * Keep it plain data (no React, no icons) so both the client home page and
 * the server-side PDF renderer can import it.
 */

export const NAME = "Gafar Aleshe";
export const TITLE = "Software Engineer Student";
export const LOCATION = "Portsmouth, United Kingdom";

/** Public contact address used across the website. */
export const EMAIL = "contact@gafaraleshe.com";
/** Personal address kept on the CV only, so recruiters reach the main inbox. */
export const CV_EMAIL = "gafaraleshe2411@gmail.com";
export const SITE_URL = "https://gafaraleshe.com";
export const GITHUB_URL = "https://github.com/gafaraleshe";
export const LINKEDIN_URL = "https://www.linkedin.com/in/gafaraleshe/";

// The generated CV, and the file name it downloads as.
export const CV_PDF = "/cv.pdf";
export const CV_FILENAME = "Gafar_Aleshe_CV.pdf";

export type Experience = {
  company: string;
  companyHref?: string;
  role: string;
  start: string;
  end: string;
  bullets?: string[];
};

export const experience: Experience[] = [
  {
    company: "FrontToBack Development",
    companyHref: "https://fronttobackdev.com/",
    role: "Frontend Developer & Creative Director",
    start: "Dec 22",
    end: "Now",
    bullets: [
      "Built and deployed 25+ production web applications end to end, from requirements gathering through deployment, delivering responsive, accessible, mobile-first interfaces.",
      "Implemented e-commerce functionality and SEO integrations using WooCommerce and Yoast, contributing to 3.2× lead growth while maintaining 98% client retention.",
      "Coordinated work with clients and team members through Slack and Trello, communicating progress in writing and verbally and delivering against deadlines.",
    ],
  },
  {
    company: "McDonald's UK",
    role: "Crew Trainer (Part-Time)",
    start: "Jul 23",
    end: "Now",
  },
  {
    company: "SHOTBYGAFAR",
    companyHref: "https://shotbygafar.com",
    role: "Founder & Creative Director",
    start: "Aug 24",
    end: "Now",
  },
];

export type Project = {
  name: string;
  tagline: string;
  stack: string[];
  // Shown beside the name: live sites, or the context for coursework.
  links?: { label: string; href: string }[];
  context?: string;
  bullets: string[];
};

export const projects: Project[] = [
  {
    name: "Hermite Labs",
    tagline: "Full-stack SaaS platform for creative businesses",
    stack: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "Docker"],
    links: [
      { label: "hermitelabs.com", href: "https://hermitelabs.com" },
      { label: "flow.hermitelabs.com", href: "https://flow.hermitelabs.com" },
    ],
    bullets: [
      "Architected a multi-tier SaaS platform (Next.js/React client, Node.js API services, PostgreSQL data layer) in a TypeScript monorepo, defining the system design from an open-ended product idea.",
      "Developed HermiteFlow, a CRM and invoicing application supporting client management, invoice generation, business workflows and automated UK VAT calculations.",
      "Designed type-safe API workflows backed by PostgreSQL, implementing authentication, role-based access control and validated data handling.",
      "Containerised services with Docker and implemented automated testing and CI/CD workflows using Jest and GitHub Actions, with version control in Git.",
    ],
  },
  {
    name: "Compound",
    tagline: "Secure studio booking system",
    stack: ["React", "Node.js", "Express", "SQLite"],
    context: "University coursework",
    bullets: [
      "Built a three-tier booking application for studio rooms and equipment: React client, Express REST API and SQLite database, supporting full CRUD workflows.",
      "Designed the database schema in SQL DDL and applied secure-by-design practices, evaluating multi-factor authentication approaches for user login.",
      "Audited the application against the OWASP Top 10 (2021), articulating risks and mitigations in a Harvard-referenced technical report and recorded demo.",
    ],
  },
  {
    name: "University Library Management System",
    tagline: "Relational database design",
    stack: ["MySQL", "SQL"],
    context: "University coursework",
    bullets: [
      "Modelled a university library's books, copies, members, staff, loans and fines as a 9-table ERD, normalised step by step from UNF to Third Normal Form.",
      "Implemented the schema in MySQL with primary/foreign key constraints, triggers and indexes; wrote queries using joins, set operations, grouping and aggregates, analysing performance with EXPLAIN.",
    ],
  },
];

// Smaller and earlier work, listed on the home page from GitHub.
export const earlierProjects: { name: string; detail: string; href: string }[] =
  [
    {
      name: "FrontToBack Database System",
      detail:
        "Python + SQLite client, employee and order records, with merge sort and binary search",
      href: "https://github.com/gafaraleshe/EmployeeManagementSystem",
    },
    {
      name: "Financial Transaction Tracker",
      detail:
        "Python command-line tracker for income, expenses and category summaries",
      href: "https://github.com/gafaraleshe/FinancialTransactionTracker",
    },
    {
      name: "First portfolio",
      detail: "Hand-written HTML and CSS, my first site",
      href: "https://github.com/gafaraleshe/Portfolio",
    },
  ];

export const skills: [string, string[]][] = [
  ["Languages", ["C++", "Python", "TypeScript", "JavaScript"]],
  ["Frameworks & Libraries", ["React", "Next.js", "Node.js"]],
  ["Databases", ["PostgreSQL", "MySQL"]],
  ["Developer Tools", ["Git", "GitHub", "Linux", "VS Code"]],
  [
    "Core Computer Science",
    [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Operating Systems",
    ],
  ],
];

export type Entry = { name: string; detail: string; notes?: string[] };

export const education: Entry[] = [
  {
    name: "University of Essex Online",
    detail: "BSc Computer Science, expected graduation 2028",
    notes: [
      "Completed Certificate of Higher Education (CertHE) in Computer Science with a 77% average (First-class standard)",
      "Relevant modules: Data Structures & Algorithms, Object-Oriented Programming, Web Application Development, Data Modelling",
    ],
  },
  {
    name: "Havant and South Downs College",
    detail:
      "A Levels: Computer Science, Mathematics, Further Maths, Sept 2023 – Jul 2025",
  },
];

export const certifications: Entry[] = [
  {
    name: "CS50x: Introduction to Computer Science",
    detail: "HarvardX (edX)",
  },
  { name: "AWS Cloud Practitioner Essentials", detail: "AWS (edX)" },
  { name: "Introduction to Generative AI", detail: "AWS Educate" },
  {
    name: "Full-Stack Web Development & Python Pro Bootcamps",
    detail: "Dr Angela Yu",
  },
  { name: "Web Development Fundamentals", detail: "IBM" },
  {
    name: "AI Fundamentals: Foundations for Understanding AI",
    detail: "IBM",
  },
];
