export interface SocialLink {
  name: string;
  url: string;
  icon: "github" | "linkedin" | "mail" | "twitter" | "file-text";
}

export interface PersonalInfo {
  name: string;
  preferredName: string;
  role: string;
  tagline: string;
  shortBio: string;
  fullBio: string[];
  location: string;
  availability: {
    status: "available" | "busy" | "open_to_offers";
    label: string;
    description: string;
  };
  email: string;
  resumeUrl: string;
  socials: SocialLink[];
}

export type TechCategory = "languages" | "frontend" | "backend" | "database" | "tools";

export interface TechItem {
  name: string;
  category: TechCategory;
  level: "Advanced" | "Proficient" | "Familiar";
  description?: string;
  popular?: boolean;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  year: string;
  image?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  credentialUrl?: string;
  skills: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
  achievements: string[];
  techStack: string[];
}

export interface PortfolioData {
  personalInfo: PersonalInfo;
  techStacks: TechItem[];
  projects: Project[];
  certifications: Certification[];
  experiences: Experience[];
  contact: {
    heading: string;
    subheading: string;
    email: string;
    locationNote: string;
    responseTime: string;
  };
}

export const portfolioData: PortfolioData = {
  personalInfo: {
    name: "Aaron Kyle Efondo",
    preferredName: "Aaron",
    role: "Full-Stack Software Engineer & Web Developer",
    tagline: "Crafting modern, accessible, and high-performance web applications.",
    shortBio:
      "Passionate software engineer focused on building clean, type-safe web systems with React, Next.js, and TypeScript. Committed to exceptional UI craft, performance, and anti-slop design principles.",
    fullBio: [
      "Hello! I'm Aaron, a Software Engineer with a deep enthusiasm for building scalable, responsive web applications that blend meticulous engineering with modern visual craft.",
      "My primary expertise centers around the React ecosystem—specializing in Next.js, TypeScript, Tailwind CSS, and headless UI architectures (Shadcn UI, Radix/Base UI). On the backend, I design reliable REST APIs, database schemas, and server-side workflows using Node.js.",
      "When I'm not writing code, I love exploring emerging web technologies, optimizing application accessibility (a11y), and refining design systems.",
    ],
    location: "Philippines (GMT+8) • Open to Global Remote",
    availability: {
      status: "available",
      label: "Available for new opportunities",
      description: "Actively considering full-time software engineering roles and high-impact contract projects.",
    },
    email: "akyleefondo@gmail.com",
    resumeUrl: "/resume.pdf",
    socials: [
      {
        name: "GitHub",
        url: "https://github.com/efondo-aaronkyle",
        icon: "github",
      },
      {
        name: "LinkedIn",
        url: "https://linkedin.com/in/aaronkyle-efondo",
        icon: "linkedin",
      },
      {
        name: "Email",
        url: "mailto:akyleefondo@gmail.com",
        icon: "mail",
      },
    ],
  },

  techStacks: [
    // Languages
    { name: "TypeScript", category: "languages", level: "Advanced", popular: true },
    { name: "JavaScript (ES6+)", category: "languages", level: "Advanced", popular: true },
    { name: "HTML5 / CSS3", category: "languages", level: "Advanced", popular: true },
    { name: "SQL", category: "languages", level: "Proficient" },

    // Frontend
    { name: "React", category: "frontend", level: "Advanced", popular: true },
    { name: "Next.js (App Router)", category: "frontend", level: "Advanced", popular: true },
    { name: "Tailwind CSS", category: "frontend", level: "Advanced", popular: true },
    { name: "Shadcn UI", category: "frontend", level: "Advanced", popular: true },
    { name: "Magic UI", category: "frontend", level: "Proficient", popular: true },
    { name: "Motion (Framer Motion)", category: "frontend", level: "Proficient" },
    { name: "Redux Toolkit / Zustand", category: "frontend", level: "Proficient" },

    // Backend
    { name: "Node.js", category: "backend", level: "Proficient", popular: true },
    { name: "Express.js", category: "backend", level: "Proficient" },
    { name: "RESTful APIs", category: "backend", level: "Advanced", popular: true },
    { name: "Server Actions", category: "backend", level: "Proficient" },

    // Database
    { name: "PostgreSQL", category: "database", level: "Proficient", popular: true },
    { name: "MongoDB", category: "database", level: "Proficient" },
    { name: "Prisma ORM", category: "database", level: "Proficient" },

    // Tools & DevOps
    { name: "Git & GitHub", category: "tools", level: "Advanced", popular: true },
    { name: "Vercel", category: "tools", level: "Advanced" },
    { name: "Docker", category: "tools", level: "Familiar" },
    { name: "Postman", category: "tools", level: "Proficient" },
    { name: "VS Code", category: "tools", level: "Advanced" },
  ],

  projects: [
    {
      id: "project-1",
      title: "DevPulse",
      tagline: "Collaborative developer workspace and task management platform",
      description:
        "A full-stack project hub featuring real-time kanban boards, markdown documentation editors, and team activity streams built for agile engineering teams.",
      highlights: [
        "Architected with Next.js App Router, TypeScript, and Tailwind CSS for instant load times",
        "Implemented secure authentication and role-based access control (RBAC)",
        "Integrated optimistic UI updates with server actions and React Query",
      ],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Shadcn UI"],
      githubUrl: "https://github.com/efondo-aaronkyle/devpulse",
      liveUrl: "https://devpulse-demo.vercel.app",
      featured: true,
      year: "2025",
    },
    {
      id: "project-2",
      title: "ShopSphere",
      tagline: "Modern e-commerce platform with real-time checkout & analytics",
      description:
        "A performant storefront and vendor management dashboard with faceted search, cart state synchronization, and Stripe payment integration.",
      highlights: [
        "Sub-second page navigations leveraging Next.js partial prerendering and caching",
        "Type-safe form checkout flow validated using Zod and React Hook Form",
        "Full dark/light theme support with zero layout shift",
      ],
      techStack: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Zustand", "Stripe API"],
      githubUrl: "https://github.com/efondo-aaronkyle/shopsphere",
      liveUrl: "https://shopsphere-demo.vercel.app",
      featured: true,
      year: "2025",
    },
    {
      id: "project-3",
      title: "CloudMetrics",
      tagline: "API observability and uptime telemetry dashboard",
      description:
        "An engineering analytics platform visualizing API endpoint latencies, status codes, and server health checks with interactive time-series charts.",
      highlights: [
        "Interactive data visualizations built with Recharts and customized CSS tokens",
        "Automated polling and status alerts via custom webhooks",
        "Responsive bento grid layout optimized for mobile and desktop viewports",
      ],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Shadcn UI", "Recharts"],
      githubUrl: "https://github.com/efondo-aaronkyle/cloudmetrics",
      liveUrl: "https://cloudmetrics-demo.vercel.app",
      featured: true,
      year: "2024",
    },
    {
      id: "project-4",
      title: "EchoDocs",
      tagline: "Minimalist knowledge base and documentation browser",
      description:
        "A fast, distraction-free markdown documentation browser featuring fuzzy search, code snippet copying, and automated table of contents generation.",
      highlights: [
        "Client-side fuzzy search indexing with sub-10ms response times",
        "Accessible keyboard navigation adhering to WCAG 2.1 AA criteria",
      ],
      techStack: ["React", "TypeScript", "Tailwind CSS", "Lucide React"],
      githubUrl: "https://github.com/efondo-aaronkyle/echodocs",
      liveUrl: "https://echodocs-demo.vercel.app",
      featured: false,
      year: "2024",
    },
  ],

  certifications: [
    {
      id: "cert-1",
      title: "Meta Front-End Developer Professional Certificate",
      issuer: "Meta (Coursera)",
      issueDate: "2025",
      credentialId: "META-FE-982341",
      credentialUrl: "https://coursera.org/verify/professional-cert/META-DEMO",
      skills: ["React", "JavaScript (ES6+)", "UI/UX Design", "Accessibility", "Version Control"],
    },
    {
      id: "cert-2",
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services (AWS)",
      issueDate: "2025",
      credentialId: "AWS-CCP-778219",
      credentialUrl: "https://aws.amazon.com/verification",
      skills: ["Cloud Concepts", "Security & Compliance", "Core AWS Services", "Billing & Pricing"],
    },
    {
      id: "cert-3",
      title: "Responsive Web Design & JavaScript Algorithms",
      issuer: "freeCodeCamp",
      issueDate: "2024",
      credentialId: "FCC-RWD-551023",
      credentialUrl: "https://freecodecamp.org/certification/fcc-demo",
      skills: ["CSS Grid & Flexbox", "Data Structures", "Algorithms", "DOM Manipulation"],
    },
  ],

  experiences: [
    {
      id: "exp-1",
      role: "Frontend / Full-Stack Developer",
      company: "Software Solutions & Web Engineering",
      location: "Remote",
      period: "2024 — Present",
      description:
        "Developing high-craft client web applications, internal tools, and responsive user interfaces with Next.js and TypeScript.",
      achievements: [
        "Delivered 5+ production-grade web applications focusing on performance and accessible UI",
        "Streamlined development cycles by building reusable component libraries with Shadcn UI and Tailwind CSS",
        "Reduced Lighthouse performance penalties by optimizing images, fonts, and client bundles",
      ],
      techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    },
  ],

  contact: {
    heading: "Let's build something remarkable together.",
    subheading:
      "Whether you have an upcoming project, a full-time engineering opportunity, or just want to connect—my inbox is always open.",
    email: "akyleefondo@gmail.com",
    locationNote: "Based in the Philippines (GMT+8) • Available for asynchronous and overlapping remote schedules worldwide.",
    responseTime: "I typically respond within 24 hours.",
  },
};
