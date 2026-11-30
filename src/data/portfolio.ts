export interface SocialLink {
  name: string;
  url: string;
  icon: "github" | "linkedin" | "mail" | "twitter" | "file-text" | "instagram" | "facebook";
  handle?: string;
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

export type TechCategory = "languages" | "frameworks" | "database" | "tools";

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
  tagline?: string;
  summary?: string;
  description: string;
  highlights: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  year: string;
  image?: string;
  status?: string;
  focus?: string;
  contribution?: string;
  role?: string;
  organization?: string;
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
    eyebrow?: string;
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
        handle: "@efondo-aaronkyle",
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/aaron-kyle-efondo-7048ba264/",
        icon: "linkedin",
        handle: "Aaron Kyle Efondo",
      },
      {
        name: "Instagram",
        url: "https://www.instagram.com/kyleeefondo/",
        icon: "instagram",
        handle: "@kyleeefondo",
      },
      {
        name: "Facebook",
        url: "https://www.facebook.com/Ronkyleee7/",
        icon: "facebook",
        handle: "@Ronkyleee7",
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
    { name: "Go (Golang)", category: "languages", level: "Proficient", popular: true },
    { name: "PHP", category: "languages", level: "Proficient" },
    { name: "C / C++", category: "languages", level: "Familiar" },

    // Frameworks & Libraries
    { name: "React JS", category: "frameworks", level: "Advanced", popular: true },
    { name: "Next.js (App Router)", category: "frameworks", level: "Advanced", popular: true },
    { name: "Node.js", category: "frameworks", level: "Proficient", popular: true },
    { name: "Express.js", category: "frameworks", level: "Proficient", popular: true },
    { name: "Tailwind CSS", category: "frameworks", level: "Advanced", popular: true },
    { name: "Shadcn UI", category: "frameworks", level: "Advanced", popular: true },
    { name: "Flask (Python)", category: "frameworks", level: "Proficient" },
    { name: "Three.js", category: "frameworks", level: "Proficient", popular: true },
    { name: "RESTful APIs", category: "frameworks", level: "Advanced", popular: true },
    { name: "DaisyUI", category: "frameworks", level: "Proficient", popular: true },
    { name: "Bootstrap", category: "frameworks", level: "Proficient", popular: true },
    { name: "Magic UI", category: "frameworks", level: "Proficient", popular: true },
    { name: "reUI", category: "frameworks", level: "Proficient", popular: true },
    { name: "React Bits", category: "frameworks", level: "Proficient", popular: true },
    { name: "Motion (Framer Motion)", category: "frameworks", level: "Proficient" },

    // Database
    { name: "MySQL", category: "database", level: "Proficient", popular: true },
    { name: "SQLite", category: "database", level: "Proficient" },
    { name: "Redis", category: "database", level: "Proficient", popular: true },

    // Tools & Platforms
    { name: "Docker", category: "tools", level: "Familiar" },
    { name: "AWS", category: "tools", level: "Proficient", popular: true },
    { name: "Git & GitHub", category: "tools", level: "Advanced", popular: true },
    { name: "GitHub Projects", category: "tools", level: "Advanced", popular: true },
    { name: "GitHub Actions (CI/CD)", category: "tools", level: "Proficient", popular: true },
    { name: "Postman", category: "tools", level: "Proficient", popular: true },
    { name: "VS Code", category: "tools", level: "Advanced", popular: true },
    { name: "Notion", category: "tools", level: "Advanced", popular: true },
    { name: "MySQL Workbench", category: "tools", level: "Proficient" },
    { name: "Eclipse IDE / SceneBuilder", category: "tools", level: "Proficient" },
    { name: "XAMPP", category: "tools", level: "Proficient" },
    { name: "Render", category: "tools", level: "Proficient" },
  ],

  projects: [
    {
      id: "project-1",
      title: "Identity Provider",
      summary:
        "A central system that manages user accounts across all university platforms, handling secure sign-ins and access in one place.",
      description:
        "Identity Provider serves as the central account management system for the entire university. It handles user accounts across all campus platforms, securely managing sign-ins, logouts, and user sessions in one place. Instead of maintaining separate credentials for every school website, users rely on one protected account to navigate campus services. This keeps institutional access organized and secure while providing a smooth login experience for students, faculty, and staff.",
      status: "Completed",
      focus: "Authentication & Security",
      role: "Frontend Developer",
      organization: "PUP - Taguig · Capstone",
      contribution:
        "As Frontend Developer, I built the complete user interface using React, Vite, and Tailwind CSS. I designed and developed the sign-in and security screens—including password recovery and two-factor authentication—as well as the administrative control center where staff manage user accounts, permissions, and connected campus applications. I also implemented accessibility features, activity audit logs, and dark mode to ensure an intuitive, inclusive experience for all students and staff.",
      highlights: [
        "Engineered responsive authentication UI with intuitive sign-in, MFA, and session recovery workflows",
        "Constructed administrative dashboards for user management, role assignments, and audit logging",
        "Implemented web accessibility tools, activity tracking, and theme support for university users",
      ],
      techStack: [
        "React",
        "Tailwind CSS",
        "Node.js",
        "Go (Golang)",
        "MySQL",
        "WebAuthn",
        "Redis",
        "Docker",
        "AWS",
        "Vite",
        "Shadcn UI",
        "reUI",
      ],
      githubUrl: "https://github.com/Iskolutions-Capstone-Dev-Team/Identity-Provider",
      featured: true,
      year: "November 2025 - Present",
      image: "/IDP.png",
    },
    {
      id: "project-2",
      title: "One Portal",
      summary:
        "A personalized university dashboard where students, faculty, and staff can launch all their campus services without having to log in again.",
      description:
        "One Portal serves as the central university dashboard for students, faculty, and staff to access campus applications in one place. Connected to the university's Identity Provider, the portal personalizes what each person sees based on their account type—instantly displaying only the specific systems, tools, and services assigned to their account type. By logging in once through One Portal, users can launch any available campus application directly without ever having to enter their credentials or sign in again, eliminating scattered links and repeated logins across the university.",
      status: "Completed",
      focus: "Campus Portal",
      role: "Frontend Developer",
      organization: "PUP - Taguig · Capstone",
      contribution:
        "As Frontend Developer, I developed the web application from the ground up using React, Vite, and Tailwind CSS. I designed the responsive landing page and main dashboard that displays only the specific systems each student, faculty, or staff member is allowed to access based on their account type. I implemented the one-click sign-in integration with Identity Provider so users can instantly open any university service without logging in again, alongside profile management, accessibility controls, and dark mode.",
      highlights: [
        "Architected role-tailored dashboard interfaces dynamically adapting to each user's account type",
        "Integrated seamless one-click access with Identity Provider eliminating repeated logins across campus",
        "Built responsive landing page, search toolbar, and service launchers for easy system discovery",
      ],
      techStack: [
        "React",
        "Three.js",
        "Tailwind CSS",
        "Node.js",
        "Go (Golang)",
        "MySQL",
        "Redis",
        "Docker",
        "AWS",
        "Vite",
        "Shadcn UI",
        "reUI",
        "React Bits",
      ],
      githubUrl: "https://github.com/Iskolutions-Capstone-Dev-Team/One-Portal",
      featured: true,
      year: "November 2025 - Present",
      image: "/OP.png",
    },
    {
      id: "project-3",
      title: "Love Cee System",
      tagline: "Point-of-sale platform with real-time stock & sales tracking",
      summary:
        "A Point of Sale platform built to record customer orders and track inventory during booth pop-ups and deliveries.",
      description:
        "Love Cee System is a Point of Sale and inventory management platform built to help an independent small business easily record customer orders, calculate sales, and track inventory during booth pop-ups and deliveries. It allows the owner to quickly log transactions on any device in real time, automatically updating stock levels and daily revenue to eliminate manual record-keeping.",
      status: "In Development",
      focus: "POS & Inventory",
      role: "Full-Stack Developer",
      organization: "Love Cee · Small Business",
      contribution:
        "As Full-Stack Developer, I engineered the complete Point of Sale and inventory management platform for Love Cee using React, Vite, Node.js, and Express. I architected the real-time MySQL database transactions to eliminate inventory drift, constructed responsive staff dashboards with Shadcn UI and Tailwind CSS, and containerized deployment via Docker.",
      highlights: [
        "Constructed responsive frontend dashboards using React, Vite, Shadcn UI, and Tailwind CSS",
        "Engineered scalable backend REST APIs using Node.js and Express for order lifecycle processing",
        "Integrated real-time MySQL database transactions and Docker containerization ensuring zero stock drift",
      ],
      techStack: [
        "React",
        "Node.js",
        "Express.js",
        "MySQL",
        "Tailwind CSS",
        "Vite",
        "Docker",
        "Shadcn UI",
      ],
      githubUrl: "https://github.com/efondo-aaronkyle/_Love.cee-POS-Inventory-System",
      featured: false,
      year: "February 2026 - Present",
      image: "/LOVE_CEE.png",
    },
    {
      id: "project-4",
      title: "Notion Task Script (CLI Tool)",
      tagline: "Offline task manager syncing local notes to Notion database",
      summary:
        "An offline task manager created to log tasks locally without Wi-Fi, then sync them to Notion once back online.",
      description:
        "Notion Task Script is an offline-first task manager created to solve a common frustration with cloud notes. While Notion is great for tracking school and project assignments, it requires an active internet connection to access or update pages. When tasks were handed out and Wi-Fi was unavailable, recording them immediately was difficult. To fix this, I built a lightweight desktop tool that saves task notes locally on my device so I can create, view, and edit them completely offline. Once connected to Wi-Fi, a single command smoothly syncs all newly recorded tasks straight into my Notion workspace, ensuring no assignment is lost.",
      status: "Completed",
      focus: "Task Automation",
      role: "Developer",
      organization: "Personal",
      contribution:
        "As Developer, I architected this offline-first terminal productivity tool using Python. I implemented local JSON cache persistence with automated cloud synchronization to Notion via its official API, complete with conflict resolution and offline queueing.",
      highlights: [
        "Implemented full local offline CRUD operations using structured JSON storage",
        "Integrated official Notion API to serialize and push pending tasks safely upon reconnection",
        "Engineered fail-safe fallback mechanisms to protect task data integrity if network sync fails",
      ],
      techStack: [
        "Python",
        "Notion API",
        "JSON",
      ],
      githubUrl: "https://github.com/efondo-aaronkyle/Notion-Task-Script",
      featured: false,
      year: "April 2026",
      image: "/NOTION_TASK.png",
    },
    {
      id: "project-5",
      title: "Event Tracker",
      tagline: "Event scheduling & equipment management system",
      summary:
        "An event and equipment management web application developed to modernize manual school scheduling and eliminate record inconsistencies.",
      description:
        "An event and equipment management web application born from observing real campus bottlenecks with manual pen-and-paper logging. Seeing how offline spreadsheets and physical logbooks led to scheduling conflicts, untracked venue double-bookings, and missing equipment records, I conceptualized and built Event Tracker to centralize campus activity workflows. The platform provides automated scheduling validation, transparent venue reservations, and real-time equipment availability tracking to replace error-prone manual records with a reliable digital source of truth.",
      status: "Completed",
      focus: "Event Scheduling",
      role: "Full-Stack Developer",
      organization: "Personal",
      contribution:
        "As Full-Stack Developer, I designed and developed the scheduling workflows and venue reservation platform using Python, Flask, SQLite, and Gunicorn. I built responsive administrative interfaces with Bootstrap and JavaScript, and integrated automated CI/CD pipelines via GitHub Actions for seamless deployment on Render.",
      highlights: [
        "Developed comprehensive scheduling workflows using Python, Flask, SQLite, and Gunicorn",
        "Constructed responsive administrative interfaces with HTML, CSS, JavaScript, and Bootstrap",
        "Integrated automated CI/CD deployment pipelines using GitHub Actions",
      ],
      techStack: [
        "Python",
        "Flask",
        "SQLite",
        "JavaScript",
        "Bootstrap",
        "GitHub Actions",
        "Gunicorn",
        "Render",
      ],
      githubUrl: "https://github.com/efondo-aaronkyle/Event-Tracker",
      featured: false,
      year: "July 2025 - August 2025",
      image: "/EVENT_TRACKER.png",
    },
    {
      id: "project-6",
      title: "VehixRentals",
      tagline: "Object-oriented vehicle rental desktop application with secure transactions",
      summary:
        "A vehicle rental and booking desktop application built to simplify customer reservations and streamline fleet management.",
      description:
        "VehixRentals is a vehicle rental and booking desktop application built to simplify the rental process for customers and streamline fleet operations for business staff. For customers, the platform provides an easy-to-use catalog where they can browse available cars and vans, check daily rates, reserve rental dates, and track their booking history in one place. For administrators, it offers a centralized dashboard to manage vehicle inventory, approve rental requests, monitor fleet availability, and review customer feedback. By automating the entire reservation workflow, the system eliminates manual booking errors and delivers a hassle-free rental experience for everyone.",
      status: "Completed",
      focus: "Vehicle Rental System",
      role: "Java Developer",
      organization: "PUP - Taguig · Project",
      contribution:
        "As Java Developer, I engineered the vehicle management module (CRUD operations) across JavaFX SceneBuilder UI, controller logic, and backend service layers. I implemented relational MySQL persistence for vehicle inventory and dashboard metrics, and standardized comprehensive Javadocs across models, controllers, and DAOs.",
      highlights: [
        "Engineered vehicle inventory CRUD operations with JavaFX SceneBuilder UI and VehicleService logic",
        "Implemented relational MySQL persistence via DAOs for vehicle records, dashboard metrics, and user stats",
      ],
      techStack: [
        "Java",
        "MySQL",
        "SceneBuilder",
      ],
      githubUrl: "https://github.com/franco-fernettepearl/VehixRentals-GrOOP",
      featured: false,
      year: "March 2025 - June 2025",
      image: "/VEHIX_RENTALS.png",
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
      techStack: ["Java", "MySQL", "SceneBuilder"],
    },
  ],

  contact: {
    eyebrow: "Get in touch",
    heading: "Say hello.",
    subheading:
      "Have an idea, an opportunity, a recommendation, or just want to say hi? I'd love to hear from you! Drop me a message or reach out directly — I'm always happy to connect.",
    email: "akyleefondo@gmail.com",
    locationNote: "Based in Taguig, Philippines • Open to onsite, hybrid, and remote roles.",
    responseTime: "Usually replies within a day",
  },
};
