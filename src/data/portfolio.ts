export type ThumbnailVariant = "campus" | "analytics" | "finance";

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  thumbnail: ThumbnailVariant;
}

export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  accent: "cyan" | "indigo";
  skills: string[];
}

export const SITE_CONFIG = {
  name: "Arthur Osemeka",
  initials: "AO",
  role: "Frontend Developer",
  headline: "Frontend Developer building fast, responsive web applications",
  location: "Abuja, Nigeria",
  university: "Nile University of Nigeria",
  degree: "B.Sc. Software Engineering (3rd Year)",
  availability: "Open to 2027 SIWES & Frontend Internships",
  email: "jnrosemeka@gmail.com",
  githubUrl: "https://github.com/arthurosemeka",
  linkedinUrl: "https://linkedin.com/in/arthurosemeka",
};

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    description: "Core languages and frameworks for responsive, type-safe UIs.",
    accent: "cyan",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS"],
  },
  {
    id: "tools",
    label: "Tools",
    description: "Workflow, design handoff, version control, and API integration.",
    accent: "indigo",
    skills: ["Git", "GitHub", "Figma", "REST APIs"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "nilehub",
    title: "NileHub — Student Workspace",
    category: "Web Application",
    description:
      "A fast campus companion for organizing course timetables, lecture resources, and real-time CGPA tracking with instant search.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    liveUrl: "https://nilehub-demo.vercel.app",
    githubUrl: "https://github.com/arthurosemeka/nilehub",
    thumbnail: "campus",
  },
  {
    id: "pulsemetrics",
    title: "PulseMetrics — Analytics Dashboard",
    category: "SaaS Interface",
    description:
      "A responsive SaaS dashboard with interactive KPI summaries, filterable transaction feeds, and dark-mode data visualizations.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "REST APIs"],
    liveUrl: "https://pulsemetrics-demo.vercel.app",
    githubUrl: "https://github.com/arthurosemeka/pulsemetrics",
    thumbnail: "analytics",
  },
  {
    id: "finflow",
    title: "FinFlow — Expense & Budget App",
    category: "Fintech UI",
    description:
      "A sleek personal finance tracker featuring monthly budget targets, category breakdowns, and responsive mobile-first layouts.",
    techStack: ["Next.js", "React", "Tailwind CSS", "Figma"],
    liveUrl: "https://finflow-demo.vercel.app",
    githubUrl: "https://github.com/arthurosemeka/finflow",
    thumbnail: "finance",
  },
];
