export const profile = {
  name: "Harsh Patidar",
  username: "harshpatidar245",
  avatar: "https://github.com/harshpatidar245.png",
  tagline: "Frontend Developer · React · Next.js · TypeScript",
  bio: "Frontend Developer at Bestpeers building scalable, production-grade web apps with Next.js, React & TypeScript. I care about clean component architecture, secure auth, and fast UIs. 100+ LeetCode solved.",
  location: "Indore, M.P, India",
  email: "harshpatidar2452004@gmail.com",
  phone: "+91-6265300768",
  github: "https://github.com/harshpatidar245",
  linkedin: "https://www.linkedin.com/in/harsh-patidar-38323b250",
};

export interface Job {
  company: string;
  role: string;
  period: string;
  emoji: string;
  stack: string[];
  bullets: string[];
}

export const experience: Job[] = [
  {
    company: "Bestpeers",
    role: "Frontend Developer — React · Next.js · TypeScript · JavaScript",
    period: "Sept 2025 – Present",
    emoji: "💼",
    stack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "NextAuth.js",
      "Zustand",
      "TanStack React Query",
      "Atomic Design",
    ],
    bullets: [
      "Developed and maintained scalable, production-grade web applications using Next.js, React.js and TypeScript, ensuring high performance and maintainability.",
      "Implemented secure authentication and role-based access control (RBAC) using NextAuth.js with 2FA across multiple roles — PowerUser, Admin and NormalUser.",
      "Designed reusable, modular UI components using Atomic Design principles and React hooks, improving code maintainability and consistency.",
      "Integrated Zustand and TanStack React Query for client & server state management — handling caching, synchronization and API requests efficiently.",
      "Optimized application performance using code-splitting, lazy loading and render optimization to improve load times and user experience.",
    ],
  },
];

export interface Repo {
  name: string;
  emoji: string;
  description: string;
  language: string;
  langColor: string;
  visibility: string;
  stars: number;
  forks: number;
  highlights: string[];
  tech: string[];
}

export const repos: Repo[] = [
  {
    name: "loanbook-agency-portal",
    emoji: "🏦",
    description:
      "Role-based financial operations platform for borrower and deal lifecycle management — built at Bestpeers.",
    language: "TypeScript",
    langColor: "#3178c6",
    visibility: "Private",
    stars: 142,
    forks: 26,
    highlights: [
      "RBAC across PowerUser, Admin & NormalUser with secure routing and NextAuth 2FA",
      "End-to-end borrower & deal workflows: drawdown requests, checker approvals, agent assignment",
      "Audit tracking with viewer logs, starring & activity history for operational transparency",
      "PDF generation and export for business-critical reporting and record management",
    ],
    tech: ["Next.js", "React.js", "TypeScript", "NextAuth.js", "Zustand", "TanStack React Query"],
  },
  {
    name: "hexaloop",
    emoji: "🌐",
    description:
      "Modern service-based website with a modular Atomic Design architecture and a dynamic content backend.",
    language: "TypeScript",
    langColor: "#3178c6",
    visibility: "Public",
    stars: 96,
    forks: 18,
    highlights: [
      "Built with Next.js using a modular Atomic Design architecture for scalable UI",
      "Node.js + Express + MongoDB backend for dynamic content management and APIs",
      "Cloudinary integration for secure media uploads and optimized asset delivery",
    ],
    tech: ["Next.js", "Node.js", "Express.js", "MongoDB", "Cloudinary", "TypeScript", "Tailwind CSS"],
  },
];

export interface SkillGroup {
  title: string;
  icon: string;
  skills: { name: string; level: number; color: string }[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    icon: "📝",
    skills: [
      { name: "C++", level: 85, color: "#f34b7d" },
      { name: "Java", level: 75, color: "#b07219" },
      { name: "JavaScript", level: 92, color: "#f1e05a" },
      { name: "TypeScript", level: 90, color: "#3178c6" },
      { name: "SQL", level: 78, color: "#e38c00" },
      { name: "HTML5", level: 92, color: "#e34c26" },
      { name: "CSS3", level: 90, color: "#563d7c" },
    ],
  },
  {
    title: "Frontend & Frameworks",
    icon: "⚛️",
    skills: [
      { name: "Next.js", level: 92, color: "#e6edf3" },
      { name: "React.js", level: 92, color: "#61dafb" },
      { name: "Tailwind CSS", level: 90, color: "#38bdf8" },
      { name: "Bootstrap", level: 80, color: "#7952b3" },
      { name: "CSS Modules", level: 84, color: "#cc6699" },
      { name: "Vibe Design System", level: 78, color: "#a371f7" },
    ],
  },
  {
    title: "Backend & State",
    icon: "🔗",
    skills: [
      { name: "Node.js", level: 85, color: "#3fb950" },
      { name: "Express.js", level: 84, color: "#e6edf3" },
      { name: "NextAuth.js", level: 86, color: "#a371f7" },
      { name: "Zustand", level: 84, color: "#d29922" },
      { name: "TanStack React Query", level: 84, color: "#ff4154" },
      { name: "Axios", level: 85, color: "#5a29e4" },
    ],
  },
  {
    title: "Databases & Tools",
    icon: "🗄️",
    skills: [
      { name: "MongoDB", level: 85, color: "#3fb950" },
      { name: "Firebase", level: 80, color: "#ffca28" },
      { name: "Cloudinary", level: 82, color: "#3448c5" },
      { name: "Zod", level: 82, color: "#3068b7" },
      { name: "Git & GitHub", level: 88, color: "#f05033" },
      { name: "Postman", level: 80, color: "#ff6c37" },
      { name: "VS Code", level: 92, color: "#58a6ff" },
    ],
  },
  {
    title: "Core CS & Practices",
    icon: "🧠",
    skills: [
      { name: "DSA", level: 84, color: "#a371f7" },
      { name: "OOP", level: 85, color: "#d29922" },
      { name: "DBMS", level: 80, color: "#db61a2" },
      { name: "Atomic Design", level: 86, color: "#61dafb" },
      { name: "RBAC / Auth", level: 84, color: "#3fb950" },
    ],
  },
];

export interface TimelineItem {
  hash: string;
  title: string;
  place: string;
  meta: string;
  date: string;
  branch: string;
}

export const education: TimelineItem[] = [
  {
    hash: "a1b2c3d",
    title: "B.Tech — Information Technology",
    place: "Acropolis Institute of Technology and Research",
    meta: "CGPA 6.8 · Indore, M.P",
    date: "Aug 2021 – May 2025",
    branch: "main",
  },
  {
    hash: "e4f5a6b",
    title: "Senior Secondary Examination",
    place: "Agarwal Public School",
    meta: "67.83% · Indore, M.P",
    date: "May 2021",
    branch: "origin",
  },
];

export interface Cert {
  tag: string;
  name: string;
  issuer: string;
  emoji: string;
}

export const certifications: Cert[] = [
  { tag: "v3.0.0", name: "Salesforce AI Associate Certification", issuer: "Salesforce", emoji: "🤖" },
  { tag: "v2.0.0", name: "Database Management System", issuer: "NPTEL", emoji: "🗄️" },
  { tag: "v1.0.0", name: "JavaScript Crash Course", issuer: "Udemy", emoji: "⚡" },
];

export const stats = [
  { label: "LeetCode solved", value: 100, suffix: "+" },
  { label: "User roles (RBAC)", value: 3, suffix: "" },
  { label: "Core languages", value: 7, suffix: "" },
  { label: "Frameworks & tools", value: 25, suffix: "+" },
];
