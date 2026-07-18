export const profile = {
  name: "Harsh Patidar",
  username: "harshpatidar245",
  avatar: "https://github.com/harshpatidar245.png",
  tagline: "Full-Stack Developer · MERN · Next.js",
  bio: "B.Tech IT grad building full-stack web apps with the MERN stack. 100+ LeetCode problems solved. I like clean UIs, fast APIs and shipping things that work.",
  location: "Indore, M.P, India",
  email: "harshpatidar2452004@gmail.com",
  phone: "+91-6265300768",
  github: "https://github.com/harshpatidar245",
  linkedin: "https://www.linkedin.com/in/harsh-patidar-38323b250",
};

export interface Repo {
  name: string;
  emoji: string;  
  description: string;
  language: string;
  langColor: string;
  stars: number;
  forks: number;
  topics: string[];
  highlights: string[];
  tech: string[];
}

export const repos: Repo[] = [
  {
    name: "career-growth",
    emoji: "💼",
    description:
      "Dual-role MERN job platform with secure email verification, connecting 100+ job seekers with 20+ job providers.",
    language: "JavaScript",
    langColor: "#f1e05a",
    stars: 128,
    forks: 24,
    topics: ["mern", "jobs", "nodemailer", "cloudinary"],
    highlights: [
      "Dashboards for application stats, daily activity & review status",
      "Personalized job feeds — +40% match relevance, less search time",
      "Resume uploads, editable profiles & real-time tracking for 200+ applications across 50+ listings",
      "Role-based routing + recruiter email flows — +30% shortlisting efficiency",
    ],
    tech: ["ReactJS", "Node.js", "Express.js", "MongoDB Atlas", "Nodemailer", "Cloudinary", "Tailwind CSS"],
  },
  {
    name: "estate-rooms-and-flats",
    emoji: "🏠",
    description:
      "Full-stack real estate rental platform with 50+ active properties and 30+ engaged users.",
    language: "JavaScript",
    langColor: "#f1e05a",
    stars: 94,
    forks: 17,
    topics: ["real-estate", "firebase", "oauth", "mern"],
    highlights: [
      "Firebase auth with Google OAuth + email/password login",
      "Full CRUD on listings — create, modify, delete properties",
      "Filters by area, pricing, capacity & location — +30% discoverability",
      "Cloudinary image pipeline for optimized previews & faster loads",
    ],
    tech: ["ReactJS", "Node.js", "Express.js", "MongoDB Atlas", "Firebase", "Cloudinary", "Tailwind CSS"],
  },
  {
    name: "mern-ecommerce",
    emoji: "🛒",
    description:
      "Scalable e-commerce platform supporting 1,000+ products with complete order workflows.",
    language: "JavaScript",
    langColor: "#f1e05a",
    stars: 76,
    forks: 12,
    topics: ["ecommerce", "mern", "bootstrap", "cart"],
    highlights: [
      "Responsive, mobile-first UI with smooth navigation & fast loads",
      "Secure auth + cart with real-time product updates",
      "Seamless checkout & complete order workflows",
    ],
    tech: ["ReactJS", "Node.js", "Express.js", "MongoDB", "Bootstrap"],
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
      { name: "C++", level: 88, color: "#f34b7d" },
      { name: "JavaScript", level: 90, color: "#f1e05a" },
      { name: "TypeScript", level: 80, color: "#3178c6" },
      { name: "Java", level: 75, color: "#b07219" },
      { name: "SQL", level: 78, color: "#e38c00" },
      { name: "HTML5", level: 92, color: "#e34c26" },
      { name: "CSS3", level: 90, color: "#563d7c" },
    ],
  },
  {
    title: "Frameworks & Libraries",
    icon: "⚛️",
    skills: [
      { name: "React.js", level: 90, color: "#61dafb" },
      { name: "Next.js", level: 80, color: "#e6edf3" },
      { name: "Express.js", level: 85, color: "#3fb950" },
      { name: "Tailwind CSS", level: 88, color: "#38bdf8" },
      { name: "Bootstrap", level: 82, color: "#7952b3" },
    ],
  },
  {
    title: "Tools & Core CS",
    icon: "🛠️",
    skills: [
      { name: "Git & GitHub", level: 88, color: "#f05033" },
      { name: "Node.js", level: 85, color: "#3fb950" },
      { name: "Postman", level: 80, color: "#ff6c37" },
      { name: "VS Code", level: 92, color: "#58a6ff" },
      { name: "DSA", level: 82, color: "#a371f7" },
      { name: "OOP", level: 85, color: "#d29922" },
      { name: "DBMS", level: 80, color: "#db61a2" },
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
  { label: "LeetCode problems", value: 100, suffix: "+" },
  { label: "Users served", value: 130, suffix: "+" },
  { label: "Products handled", value: 1000, suffix: "+" },
  { label: "Applications tracked", value: 200, suffix: "+" },
];
