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
  education: {
    degree: string;
    institution: string;
    period: string;
    location: string;
  };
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
  featured?: boolean;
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
    name: "Aaron Kyle D. Efondo",
    preferredName: "Aaron",
    role: "Frontend & Full-Stack Developer",
    tagline: "Building accessible web experiences, robust APIs, and clean software architectures.",
    shortBio:
      "I'm a BSIT student at PUP Taguig, turning ideas into practical digital experiences. Passionate about building fast, intuitive websites and helpful software that people actually enjoy using.",
    fullBio: [
      "Hello! I'm Aaron Kyle Efondo, an Information Technology developer based in Taguig, Philippines. I specialize in building responsive, accessible web applications and full-stack solutions with clean architectures.",
      "My primary expertise centers around modern web technologies—specializing in React JS, Next.js, TypeScript, Tailwind CSS, and Shadcn UI. On the backend, I design reliable services and APIs using Node.js, Express, Flask, and Java.",
      "From engineering a centralized Identity Provider on AWS and the unified One Portal to building offline-first Python CLI tools and participating in disaster-resilience hackathons (EarthPulse), I take pride in writing readable, maintainable, and human-centric software.",
    ],
    location: "Taguig, Philippines",
    education: {
      degree: "Bachelor of Science in Information Technology",
      institution: "Polytechnic University of the Philippines",
      period: "2023 — Present",
      location: "Taguig, PH",
    },
    availability: {
      status: "available",
      label: "Available for internships & developer roles",
      description: "Actively seeking full-time software engineering roles, internships, and collaborative web projects.",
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
        url: "https://www.linkedin.com/in/aaron-kyle-efondo-7048ba264/",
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
    { name: "JavaScript (ES6+)", category: "languages", level: "Advanced", popular: true },
    { name: "TypeScript", category: "languages", level: "Advanced", popular: true },
    { name: "HTML5 / CSS3", category: "languages", level: "Advanced", popular: true },
    { name: "Python", category: "languages", level: "Advanced", popular: true },
    { name: "Java", category: "languages", level: "Proficient", popular: true },
    { name: "PHP", category: "languages", level: "Proficient" },
    { name: "MySQL / SQL", category: "languages", level: "Proficient", popular: true },
    { name: "C / C++", category: "languages", level: "Familiar" },

    // Frontend
    { name: "React JS", category: "frontend", level: "Advanced", popular: true },
    { name: "Next.js (App Router)", category: "frontend", level: "Advanced", popular: true },
    { name: "Tailwind CSS", category: "frontend", level: "Advanced", popular: true },
    { name: "Shadcn UI", category: "frontend", level: "Advanced", popular: true },
    { name: "DaisyUI", category: "frontend", level: "Proficient", popular: true },
    { name: "Bootstrap", category: "frontend", level: "Proficient" },
    { name: "Magic UI", category: "frontend", level: "Proficient", popular: true },
    { name: "Motion (Framer Motion)", category: "frontend", level: "Proficient" },

    // Backend
    { name: "Node.js", category: "backend", level: "Proficient", popular: true },
    { name: "Express.js", category: "backend", level: "Proficient", popular: true },
    { name: "Flask (Python)", category: "backend", level: "Proficient" },
    { name: "RESTful APIs", category: "backend", level: "Advanced", popular: true },

    // Database
    { name: "MySQL", category: "database", level: "Proficient", popular: true },
    { name: "SQLite", category: "database", level: "Proficient" },
    { name: "MySQL Workbench", category: "database", level: "Proficient" },

    // Tools & DevOps
    { name: "Git & GitHub", category: "tools", level: "Advanced", popular: true },
    { name: "GitHub Projects", category: "tools", level: "Advanced", popular: true },
    { name: "GitHub Actions (CI/CD)", category: "tools", level: "Proficient", popular: true },
    { name: "Docker", category: "tools", level: "Familiar" },
    { name: "Postman", category: "tools", level: "Proficient", popular: true },
    { name: "VS Code", category: "tools", level: "Advanced", popular: true },
    { name: "Notion", category: "tools", level: "Advanced", popular: true },
    { name: "Eclipse IDE / SceneBuilder", category: "tools", level: "Proficient" },
    { name: "XAMPP", category: "tools", level: "Proficient" },
  ],

  projects: [
    {
      id: "project-1",
      title: "Identity Provider (IdP)",
      tagline: "Centralized Single Sign-On (SSO) authentication & identity service",
      description:
        "A dedicated identity provider system designed to centralize Single Sign-On (SSO) credential validation and secure access control across distributed institutional platforms and services.",
      highlights: [
        "Architected centralized Single Sign-On (SSO) authentication for unified institutional identity",
        "Engineered with strict emphasis on security, token verification, and scalable user provisioning",
        "Configured high-availability cloud infrastructure and access pipelines on AWS",
      ],
      techStack: ["AWS", "SSO", "Security", "VS Code", "GitHub Projects", "Notion"],
      githubUrl: "https://github.com/efondo-aaronkyle",
      featured: true,
      year: "2025",
    },
    {
      id: "project-2",
      title: "One Portal",
      tagline: "Unified institutional web portal & service gateway",
      description:
        "A centralized institutional web portal serving as a unified gateway for university services, consolidating distributed systems and administrative tools into a single, cohesive user dashboard.",
      highlights: [
        "Consolidated multi-department institutional systems and tools into an intuitive unified dashboard",
        "Integrated seamless authentication workflows powered by the centralized Identity Provider",
        "Managed project sprints, requirements tracking, and system integration via Notion and GitHub Projects",
      ],
      techStack: ["AWS", "Spaceship", "GitHub Projects", "Notion", "VS Code", "Web Architecture"],
      githubUrl: "https://github.com/efondo-aaronkyle",
      featured: true,
      year: "2025",
    },
    {
      id: "project-3",
      title: "Love.cee POS Inventory System",
      tagline: "Full-stack point-of-sale platform with real-time stock & sales tracking",
      description:
        "A full-stack Point of Sale and inventory management platform built to monitor real-time transactions, track daily sales, and automate stock level audits.",
      highlights: [
        "Constructed responsive frontend dashboards using React JS, Shadcn UI, and Tailwind CSS",
        "Engineered scalable backend REST APIs using Node.js and Express for order lifecycle processing",
        "Integrated real-time database updates ensuring zero inventory drift during peak transactions",
      ],
      techStack: ["React JS", "Node.js", "Express.js", "Shadcn UI", "Tailwind CSS", "REST API"],
      githubUrl: "https://github.com/efondo-aaronkyle",
      featured: false,
      year: "2025",
    },
    {
      id: "project-4",
      title: "Notion Task Script (CLI Tool)",
      tagline: "Offline-first Python CLI utility syncing local tasks to Notion database",
      description:
        "A developer command-line tool for managing productivity tasks locally with JSON offline storage and automated cloud synchronization via the Notion API.",
      highlights: [
        "Implemented full local offline CRUD operations using structured JSON storage",
        "Integrated official Notion API to serialize and push pending tasks safely upon reconnection",
        "Engineered fail-safe fallback mechanisms to protect task data integrity if network sync fails",
      ],
      techStack: ["Python", "Notion API", "JSON", "CLI Tool", "Offline Sync"],
      githubUrl: "https://github.com/efondo-aaronkyle",
      featured: false,
      year: "2025",
    },
    {
      id: "project-5",
      title: "Event Tracker",
      tagline: "Full-stack event scheduling & equipment management system",
      description:
        "An institutional event management web application for scheduling school activities, reserving university venues, and managing equipment availability.",
      highlights: [
        "Developed comprehensive scheduling workflows using Python, Flask, SQLite, and Gunicorn",
        "Constructed responsive administrative interfaces with HTML, CSS, JavaScript, and Bootstrap",
        "Integrated automated CI/CD deployment pipelines using GitHub Actions",
      ],
      techStack: ["Python", "Flask", "SQLite", "JavaScript", "Bootstrap", "GitHub Actions", "Gunicorn"],
      githubUrl: "https://github.com/efondo-aaronkyle",
      featured: false,
      year: "2025",
    },
    {
      id: "project-6",
      title: "VehixRentals",
      tagline: "Object-oriented vehicle rental desktop application with secure transactions",
      description:
        "A structured vehicle rental and booking desktop application built in Java adhering to rigorous Object-Oriented Programming (OOP) design principles.",
      highlights: [
        "Implemented role-based access control (RBAC) separating administrative and user functions",
        "Designed clean desktop UI utilizing SceneBuilder with relational MySQL transaction persistence",
      ],
      techStack: ["Java", "MySQL", "SceneBuilder", "Eclipse IDE", "OOP"],
      githubUrl: "https://github.com/efondo-aaronkyle",
      featured: false,
      year: "2025",
    },
  ],

  certifications: [
    {
      id: "cert-1",
      title: "DataCamp Scholarship",
      issuer: "AWSCCPUP Datacamp",
      issueDate: "December 2025 — Present",
      credentialUrl: "https://github.com/efondo-aaronkyle",
      skills: ["DataCamp", "Python", "Data Analysis", "Cloud Foundations"],
      featured: true,
    },
    {
      id: "cert-2",
      title: "TaskCraft: Building Your First To-Do App",
      issuer: "AWSCCPUP Skill Builder Department",
      issueDate: "March 2026",
      credentialUrl: "https://github.com/efondo-aaronkyle",
      skills: ["Frontend Development", "Component Design", "State Management", "UI/UX"],
      featured: true,
    },
    {
      id: "cert-3",
      title: "Git Ready to Commit: Git & GitHub Mastery Workshop",
      issuer: "AWSCCPUP Skill Builder Department",
      issueDate: "December 2025",
      credentialUrl: "https://github.com/efondo-aaronkyle",
      skills: ["Git", "GitHub Projects", "CI/CD Workflows", "Version Control"],
      featured: true,
    },
    {
      id: "cert-4",
      title: "Advanced Python Workshop",
      issuer: "Integrative Programming and Technologies 1",
      issueDate: "June 2025",
      credentialUrl: "https://github.com/efondo-aaronkyle",
      skills: ["Python", "Object-Oriented Programming", "Automation", "Algorithms"],
      featured: false,
    },
  ],

  experiences: [
    {
      id: "exp-1",
      role: "Frontend Developer",
      company: "Capstone Project",
      location: "Taguig, Philippines",
      period: "November 2025 — Present",
      description:
        "Developing responsive, accessible user interfaces and translating mockup designs into production web components.",
      achievements: [
        "Developed responsive and interactive user interfaces using React JS, Tailwind CSS, and DaisyUI",
        "Translated mockup designs into functional web components, ensuring high usability and accessibility",
        "Collaborated with backend developers to integrate APIs and optimize data flow",
      ],
      techStack: ["React JS", "Tailwind CSS", "DaisyUI", "JavaScript", "REST APIs"],
    },
    {
      id: "exp-2",
      role: "Hackathon Participant — EarthPulse",
      company: "PUP Technology Festival 2025",
      location: "Taguig, Philippines",
      period: "October 2025",
      description:
        "Participated under team Iskolutions developing an AI-based earthquake response and safety notification system.",
      achievements: [
        "Proposed real-time earthquake alerts, preparedness guides, and offline safety resources",
        "Focused on improving community resilience and disaster awareness through intuitive UX",
      ],
      techStack: ["AI Systems", "Disaster Resilience", "System Architecture"],
    },
    {
      id: "exp-3",
      role: "Backend Developer",
      company: "Object-Oriented Programming Project",
      location: "Taguig, Philippines",
      period: "March 2025 — June 2025",
      description:
        "Helped backend development of a car rental management system using Java, MySQL, and Eclipse IDE.",
      achievements: [
        "Developed role-based access control (RBAC) separating administrative and customer workflows",
        "Applied OOP principles to ensure scalable and maintainable desktop architecture",
      ],
      techStack: ["Java", "MySQL", "OOP", "Eclipse", "SceneBuilder"],
    },
  ],

  contact: {
    heading: "Let's connect and build something impactful.",
    subheading:
      "Whether you're looking for a passionate developer for your team, have an upcoming project, or want to discuss technology—my inbox is always open.",
    email: "akyleefondo@gmail.com",
    locationNote: "Based in Taguig, Philippines • Open to onsite, hybrid, and remote roles.",
    responseTime: "I typically respond within 24 hours.",
  },
};
