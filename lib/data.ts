// ---------------------------------------------------------------------------
// Single source of truth for all portfolio content.
// ---------------------------------------------------------------------------

export const person = {
  name: "Ubejd Morina",
  firstName: "Ubejd",
  role: "Full-Stack Developer",
  tagline: "Full-Stack Developer building thoughtful, fast web applications.",
  availability:
    "Currently open to junior roles and internships — remote or hybrid.",
  born: "14 April 2004, Gjilan, Kosovo",
  location: "Gjilan, Kosovo",
  // IANA zone for the live clock in the footer.
  timeZone: "Europe/Belgrade",
  cv: "/cv/ubejd-morina-cv.pdf",
  diploma: "/diploma/bsc-computer-science.pdf",
  email: "morinaubejd@gmail.com",
  phone: "+383 49 322 470",
  languages: [
    { name: "Albanian", level: "Native" },
    { name: "English", level: "Fluent" },
    { name: "German", level: "A1" },
  ],
} as const;

export type SocialKind = "email" | "github" | "linkedin" | "phone";

export const socials: {
  kind: SocialKind;
  label: string;
  handle: string;
  href: string;
}[] = [
  {
    kind: "email",
    label: "Email",
    handle: "morinaubejd@gmail.com",
    href: "mailto:morinaubejd@gmail.com",
  },
  {
    kind: "github",
    label: "GitHub",
    handle: "github.com/UbejdMo",
    href: "https://github.com/UbejdMo",
  },
  {
    kind: "linkedin",
    label: "LinkedIn",
    handle: "linkedin.com/in/ubejd-morina",
    href: "https://www.linkedin.com/in/ubejd-morina-899646261/",
  },
  {
    kind: "phone",
    label: "Phone",
    handle: "+383 49 322 470",
    href: "tel:+38349322470",
  },
];

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------

export type ProjectTag = "Full-Stack" | "Frontend" | "AI";

export type Project = {
  slug: string;
  title: string;
  year: string;
  role: string;
  summary: string;
  description: string;
  tags: ProjectTag[];
  stack: string[];
  /** Live deployment URL. Omit to hide the Live link. */
  live?: string;
  github: string;
  featured: boolean;
  /** Cover screenshot — cards + detail hero. Falls back to a generated visual. */
  cover?: string;
  /** Extra screenshots shown in the detail page "Screens" section. */
  screens?: string[];
  overview: string[];
  features: string[];
  learned: string[];
};

export const projects: Project[] = [
  {
    slug: "fieldroute",
    title: "Fieldroute",
    year: "2026",
    role: "Full-Stack Developer · 5-person Agile team",
    summary:
      "Field-service management platform with AI-assisted workflows, auth, scheduling, and task management.",
    description:
      "A field-service management platform for technicians, dispatchers, and administrators, built end-to-end with a five-person Agile team.",
    tags: ["Full-Stack", "AI"],
    stack: [
      "React",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "Anthropic API",
    ],
    live: "https://fieldroute.vercel.app",
    github: "https://github.com/UbejdMo",
    featured: true,
    cover: "/projects/fieldroute/cover.jpg",
    screens: ["/projects/fieldroute/01.jpg", "/projects/fieldroute/02.jpg"],
    overview: [
      "Fieldroute coordinates the daily reality of field service — the dispatcher assigning jobs, the technician on site, and the administrator watching the whole operation. It was the flagship deliverable of my Giga Academy internship, shipped by a five-person team working in two-week sprints.",
      "The platform pairs a typed React front end with a FastAPI back end and a PostgreSQL data layer, containerised with Docker so every developer ran the exact same stack. The Anthropic API powers assistive workflows that draft job summaries and surface the next likely action.",
    ],
    features: [
      "Role-based access for technicians, dispatchers, and administrators",
      "Scheduling and task management with real-time status",
      "AI-assisted workflows that draft summaries and suggest next steps",
      "Token-based authentication and protected API routes",
      "Dockerised dev environment for reproducible builds",
    ],
    learned: [
      "How to keep a five-person team moving in the same direction with Jira, code reviews, and a clean Git history.",
      "Designing a typed contract between a FastAPI back end and a React client so the boundary never drifts.",
      "Folding an LLM into a product as a quiet assistant rather than a gimmick.",
    ],
  },
  {
    slug: "perfume-webapp",
    title: "Perfume Web App",
    year: "2025",
    role: "Full-Stack Developer",
    summary:
      "Full-stack perfume platform with favorites, dashboards, and AI-powered conversational recommendations.",
    description:
      "A full-stack perfume platform that pairs a product catalogue with a conversational recommender.",
    tags: ["Full-Stack", "AI"],
    stack: ["React", "Node.js", "MongoDB", "Anthropic API"],
    live: "https://perfume-webapp.vercel.app",
    github: "https://github.com/UbejdMo",
    featured: true,
    cover: "/projects/perfume-webapp/cover.jpg",
    screens: [
      "/projects/perfume-webapp/01.jpg",
      "/projects/perfume-webapp/02.jpg",
    ],
    overview: [
      "A full-stack platform for browsing and discovering fragrances. Users save favourites, manage their collection from a personal dashboard, and ask a conversational assistant for recommendations grounded in the actual catalogue.",
      "MongoDB stores the product data and user state; a Node.js API ties it together; and the Anthropic API turns plain questions like \"something fresh for summer\" into grounded suggestions rather than generic answers.",
    ],
    features: [
      "Conversational, catalogue-aware recommendations",
      "Favourites and a personal collection dashboard",
      "Product catalogue backed by MongoDB",
      "Authentication and per-user state",
    ],
    learned: [
      "Modelling flexible product data in MongoDB without losing query clarity.",
      "Grounding an AI assistant in real catalogue data so suggestions stay honest.",
      "Designing dashboards that feel personal without becoming cluttered.",
    ],
  },
  {
    slug: "care-and-shine",
    title: "Care & Shine",
    year: "2025",
    role: "Full-Stack Developer",
    summary:
      "Bilingual commercial website for a car detailing business, deployed to production.",
    description:
      "A bilingual production website for a car detailing business, from responsive UI to backend integrations.",
    tags: ["Full-Stack", "Frontend"],
    stack: ["React", "Tailwind CSS", "Python", "PostgreSQL"],
    live: "https://careandshine.de",
    github: "https://github.com/UbejdMo",
    featured: true,
    cover: "/projects/care-and-shine/cover.jpg",
    screens: [
      "/projects/care-and-shine/01.jpg",
      "/projects/care-and-shine/02.jpg",
    ],
    overview: [
      "A commercial website for a German car-detailing business, built and shipped to production. The site serves two languages and presents services, pricing, and contact in a clean, fast layout that works on the phones most customers actually use.",
      "The front end is React and Tailwind CSS; a Python back end with PostgreSQL handles the dynamic pieces. This was a real client project — the constraints were real deadlines and a real audience.",
    ],
    features: [
      "Bilingual content for a German market",
      "Responsive, mobile-first marketing layout",
      "Service and pricing presentation",
      "Python + PostgreSQL backend integrations",
    ],
    learned: [
      "Shipping for a real client means clarity and reliability beat cleverness.",
      "Structuring a bilingual site so content stays in sync across languages.",
      "Keeping a marketing site genuinely fast on mid-range mobile hardware.",
    ],
  },
  {
    slug: "self-grade",
    title: "SEW — School Self-Assessment System",
    year: "2025",
    role: "Team Lead · 5-person student team",
    summary:
      "Role-based school platform where students grade their own learning daily, teachers approve, and term grades compute automatically.",
    description:
      "A school management platform built around a self-assessment learning model — students rate their own understanding, teachers review and approve, and an automated engine turns daily grades into term results.",
    tags: ["Full-Stack"],
    stack: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    live: "http://self-grade.byethost5.com",
    github: "https://github.com/UbejdMo",
    featured: false,
    cover: "/projects/self-grade/login.jpg",
    screens: [
      "/projects/self-grade/student_module.jpg",
      "/projects/self-grade/teacher_module.jpg",
      "/projects/self-grade/admin_module.jpg",
      "/projects/self-grade/parent_module.jpg",
    ],
    overview: [
      "SEW lets primary-school students grade their own understanding on an A–E scale at the end of each lesson. Their teacher — who knows how each student actually performed — reviews the submissions and approves or corrects them with a drag-and-drop interface. Approved grades flow automatically through the system: daily grades average into monthly grades, monthly into semester grades, and the two semesters into a final yearly grade. Parents follow their child's progress in real time with read-only access.",
      "I led the five-person student team and worked across every part of the system — the four role-based modules (administrator, teacher, student, parent), the automated grade engine with correct rounding, server-enforced school-hours access with live countdown and automatic logout, the bilingual Albanian/English interface, and the security layer: hashed passwords, CSRF protection, and prepared statements throughout.",
    ],
    features: [
      "Four role-based modules — administrator, teacher, student, and parent",
      "Drag-and-drop grade review and approval for teachers",
      "Automated grade engine: daily → monthly → semester → annual, computed live",
      "Server-enforced school-hours access with live countdown and auto-logout",
      "Bilingual interface (Albanian / English) persisted across the session",
      "Hashed passwords, CSRF protection, and prepared statements throughout",
    ],
    learned: [
      "Leading a five-person team: splitting a system into modules people can own while keeping one consistent design language.",
      "Grade math has real consequences — the averaging and rounding engine had to be verifiably correct, not just plausible.",
      "Business rules like time-restricted access mean nothing unless the server enforces them; the client is just a courtesy.",
      "Designing one product for four very different audiences, from an eight-year-old student to a school administrator.",
    ],
  },
];

export const projectFilters = ["All", "Full-Stack", "Frontend", "AI"] as const;
export type ProjectFilter = (typeof projectFilters)[number];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

// ---------------------------------------------------------------------------
// Timeline (experience + education)
// ---------------------------------------------------------------------------

export type TimelineKind = "work" | "education";

export type TimelineEntry = {
  kind: TimelineKind;
  title: string;
  org: string;
  location: string;
  period: string;
  meta?: string;
  summary: string;
  details: string[];
};

export const experience: TimelineEntry[] = [
  {
    kind: "work",
    title: "Full-Stack Developer Intern",
    org: "Giga Academy × Genpact",
    location: "Remote",
    period: "Mar 2026 — Jun 2026",
    summary:
      "Built full-stack applications in an enterprise Agile workflow and shipped the Fieldroute platform with a five-person team.",
    details: [
      "Built full-stack applications with React, TypeScript, FastAPI, PostgreSQL, and Docker.",
      "Worked in an Agile workflow: Jira, Git, code reviews, and Kanban.",
      "Completed hands-on training in Linux, Python, SQL, REST APIs, and security best practices.",
      "Delivered the Fieldroute project as part of a 5-person team.",
      "Practised remote collaboration and enterprise development workflows.",
    ],
  },
];

export const education: TimelineEntry[] = [
  {
    kind: "education",
    title: "BSc Computer Science",
    org: 'University "Kadri Zeka"',
    location: "Gjilan, Kosovo",
    period: "Oct 2022 — Mar 2026",
    meta: "GPA 8.34 / 10",
    summary:
      "Bachelor of Computer Science — Software Engineering and Web Design.",
    details: [
      "Software Engineering and Web Design track.",
      "Graduated March 2026 with a GPA of 8.34 / 10.",
      "Foundations across algorithms, databases, networks, and software engineering.",
    ],
  },
  {
    kind: "education",
    title: "Web Development",
    org: "Future Minds Academy",
    location: "Gjilan, Kosovo",
    period: "Jul 2024 — Jun 2025",
    summary: "Applied, project-based web development training.",
    details: [
      "Hands-on training across modern front-end and back-end web development.",
      "Built projects reinforcing responsive UI and full-stack fundamentals.",
    ],
  },
  {
    kind: "education",
    title: "Network Administration",
    org: "InfoTech Academy",
    location: "Gjilan, Kosovo",
    period: "Dec 2023 — May 2024",
    summary: "Networking fundamentals and administration.",
    details: [
      "Cisco Packet Tracer, VLANs, DHCP, and routing fundamentals.",
      "Practical network configuration and administration.",
    ],
  },
];

export const timeline: TimelineEntry[] = [...experience, ...education];

// ---------------------------------------------------------------------------
// Certifications
// ---------------------------------------------------------------------------

export type Certification = {
  title: string;
  issuer: string;
  instructor: string;
  hours: string;
  date: string;
  file: string;
};

export const certifications: Certification[] = [
  {
    title: "The Complete JavaScript Course 2025: From Zero to Expert!",
    issuer: "Udemy",
    instructor: "Jonas Schmedtmann",
    hours: "71h",
    date: "Jun 2026",
    file: "/certificates/javascript.pdf",
  },
  {
    title: "React - The Complete Guide (incl. Next.js, Redux)",
    issuer: "Udemy",
    instructor: "Maximilian Schwarzmüller",
    hours: "71.5h",
    date: "Jun 2026",
    file: "/certificates/react.pdf",
  },
  {
    title: "The Complete SQL Bootcamp (30 Hours): Go from Zero to Hero",
    issuer: "Udemy",
    instructor: "Baraa Khatib Salkini",
    hours: "30h",
    date: "Apr 2026",
    file: "/certificates/sql.pdf",
  },
  {
    title: "Typescript: The Complete Developer's Guide",
    issuer: "Udemy",
    instructor: "Stephen Grider",
    hours: "27h",
    date: "Jun 2026",
    file: "/certificates/typescript.pdf",
  },
  {
    title: "FastAPI - The Complete Course 2026 (Beginner + Advanced)",
    issuer: "Udemy",
    instructor: "Eric Roby, Chad Darby",
    hours: "21.5h",
    date: "May 2026",
    file: "/certificates/fastapi.pdf",
  },
  {
    title: "The Git & Github Bootcamp",
    issuer: "Udemy",
    instructor: "Colt Steele",
    hours: "17h",
    date: "Mar 2026",
    file: "/certificates/git-github.pdf",
  },
  {
    title: "The Complete Python Bootcamp (13Hours): Go from Zero to Hero",
    issuer: "Udemy",
    instructor: "Baraa Khatib Salkini",
    hours: "13h",
    date: "Mar 2026",
    file: "/certificates/python.pdf",
  },
  {
    title: "Agile Fundamentals: Including Scrum & Kanban",
    issuer: "Udemy",
    instructor: "The BA Guide",
    hours: "4.5h",
    date: "Jun 2026",
    file: "/certificates/agile.pdf",
  },
  {
    title: "Practical Linux Command Line 2.0",
    issuer: "Udemy",
    instructor: "Edouard Renard",
    hours: "3.5h",
    date: "Mar 2026",
    file: "/certificates/linux.pdf",
  },
  {
    title: "Claude Code - The Practical Guide",
    issuer: "Udemy",
    instructor: "Maximilian Schwarzmüller",
    hours: "3h",
    date: "Jun 2026",
    file: "/certificates/claude-code.pdf",
  },
];

// ---------------------------------------------------------------------------
// Skills
// ---------------------------------------------------------------------------

export const skillGroups: { label: string; items: string[] }[] = [
  {
    label: "Frontend",
    items: [
      "React",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    label: "Backend",
    items: ["FastAPI", "Node.js", "PHP", "Laravel", "Python"],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    label: "Tools / DevOps",
    items: ["Git", "GitHub", "Linux", "Bash", "Docker", "Agile", "Jira"],
  },
  {
    label: "Networking",
    items: ["Cisco Packet Tracer", "VLANs", "DHCP", "Routing"],
  },
];

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

export const navLinks = [
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
] as const;
