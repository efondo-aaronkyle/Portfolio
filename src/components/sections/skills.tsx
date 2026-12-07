"use client";

import * as React from "react";
import Link from "next/link";
import { portfolioData, type Project } from "@/data/portfolio";
import { BlurFade } from "@/components/magicui/blur-fade";
import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { getTechIcon } from "@/components/sections/projects";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  ArrowUpRight,
  X,
} from "lucide-react";

interface SkillItem {
  name: string;
  level: "Advanced" | "Proficient" | "Familiar";
  category: "languages" | "frontend" | "backend" | "database" | "tools";
  showCount?: boolean;
}

interface SkillCategory {
  index: string;
  title: string;
  skills: SkillItem[];
}

// Curated developer notes explaining why Aaron uses each tool in friendly, accessible 1st-person POV for all audiences
export const TECH_DESCRIPTIONS: Record<string, string> = {
  // Frontend Development
  "Next.js":
    "I used Next.js to build this portfolio website. It helps me create modern web applications that load lightning-fast, look great on search engines, and work smoothly on any device.",
  React:
    "I use React to build website screens out of reusable building blocks, making pages feel like fast, responsive mobile apps that update instantly without reloading.",
  "React JS":
    "I use React to build website screens out of reusable building blocks, making pages feel like fast, responsive mobile apps that update instantly without reloading.",
  TypeScript:
    "I used TypeScript throughout this portfolio and my projects. It acts like an intelligent spell-checker for code, catching mistakes before they ever reach the user.",
  JavaScript:
    "I use JavaScript to make web pages interactive and alive—handling button clicks, popups, instant form responses, and dynamic screen updates.",
  "HTML5 / CSS3":
    "I use HTML and CSS as the digital blueprint and styling for websites, shaping clean page layouts, crisp typography, and colors that look great on any screen.",
  "Tailwind CSS":
    "I use Tailwind CSS to quickly design sleek, modern website styles and seamless light/dark modes without messy, hard-to-maintain style sheets.",
  "Shadcn UI":
    "I use Shadcn UI to add pre-designed, accessible user controls—like modals, dropdowns, and menus—that look polished and work reliably for everyone.",
  "Magic UI":
    "I used Magic UI in this portfolio to craft delightful visual moments, including the glowing hover cards, animated buttons, and smooth transitions.",
  reUI:
    "I use reUI to assemble clean, professional dashboard layouts and user interfaces with pre-made, high-quality design blocks.",
  "React Bits":
    "I use React Bits to add fun, creative animations and physics-based motion effects that make web apps feel playful and engaging.",
  "Three.js":
    "I use Three.js to bring interactive 3D objects, models, and spatial animations directly onto website screens using the browser's graphics power.",
  DaisyUI:
    "I use DaisyUI to rapidly prototype clean, friendly website interfaces using simple, ready-to-use component styling.",
  Bootstrap:
    "I use Bootstrap to quickly arrange clean, mobile-friendly grid layouts, data tables, and straightforward administrative forms.",
  "Motion (Framer Motion)":
    "I use Motion to make website elements glide smoothly across the screen, creating natural, springy animations when users click or scroll.",

  // Backend & APIs
  "Go (Golang)":
    "I use Go to build super-fast backend engines that can process thousands of user requests at the exact same second without breaking a sweat.",
  "Node.js":
    "I use Node.js to power the behind-the-scenes brains of websites, handling user sign-ins, calculating data, and connecting to databases.",
  "Express.js":
    "I use Express.js to organize web traffic behind the scenes, making sure every button click or form submission reaches the right server action.",
  Python:
    "I use Python to write smart backend programs, automate repetitive everyday computer tasks, and process information behind the scenes.",
  Flask:
    "I use Flask to build simple, focused web backends and automated trackers that record information quietly in the background.",
  "RESTful APIs":
    "I build and connect APIs—which act like digital waiters carrying requests from user screens to server databases and returning the right results.",
  WebAuthn:
    "I implement WebAuthn so users can securely sign in with their fingerprint, Face ID, or device passkey instead of remembering passwords.",
  Java:
    "I use Java to build sturdy, dependable desktop computer programs with solid data structures and clean business rules.",
  PHP:
    "I use PHP to power server-side website scripts that handle contact forms, dynamic page content, and database queries.",
  "C / C++":
    "I use C and C++ to master fundamental computer performance, understanding how programs talk directly to computer memory and processors.",

  // Database & Cloud Infrastructure
  MySQL:
    "I use MySQL to store, organize, and safeguard user accounts, products, and records like a high-speed, organized digital filing cabinet.",
  "MySQL / SQL":
    "I use MySQL and SQL to store, organize, and safeguard user accounts, products, and records like a high-speed, organized digital filing cabinet.",
  "MySQL Workbench":
    "I use MySQL Workbench to visually map out database relationships and test database lookups before putting them live.",
  Redis:
    "I use Redis as a lightning-quick temporary memory bank to keep users logged in and serve frequent requests in milliseconds.",
  SQLite:
    "I use SQLite for lightweight, built-in storage inside offline desktop programs and small apps that don't need a heavy server.",
  Docker:
    "I use Docker to bundle whole programs into neat virtual shipping containers so they run identically on any computer or cloud server.",
  AWS:
    "I use Amazon Web Services (AWS) to host applications in the cloud, keeping them online, secure, and available to users 24/7.",
  Render:
    "I use Render to publish and run my web applications online automatically every time I update my project code.",

  // Development Tools
  "Git & GitHub":
    "I use Git and GitHub to save my work history like a time machine, test new features safely in branches, and collaborate with teams.",
  "GitHub Actions":
    "I use GitHub Actions as an automated quality inspector that runs tests and publishes updates the moment I save new code.",
  "GitHub Projects":
    "I use GitHub Projects to organize my task boards, prioritize upcoming features, and track project progress from start to finish.",
  "VS Code":
    "I use VS Code as my daily code workshop, customized with smart extensions and shortcuts to write clean software comfortably.",
  Postman:
    "I use Postman to test and simulate server communications, ensuring all data sent between the app and server is accurate.",
  Notion:
    "I use Notion to organize my project roadmaps, brainstorm application architecture, and keep all my development notes in one place.",
  SceneBuilder:
    "I use SceneBuilder to visually drag-and-drop buttons, windows, and panels when designing Java desktop software interfaces.",
  "Eclipse IDE":
    "I use Eclipse IDE to write, inspect, and run large Java desktop applications with full debugging and project management tools.",
  XAMPP:
    "I use XAMPP to run a personal offline test server on my laptop for quick web prototyping and database testing without internet.",
  Vite:
    "I use Vite to start up local development environments instantly, giving me real-time screen updates the moment I type code.",
};

export function getTechDescription(techName: string): string {
  if (TECH_DESCRIPTIONS[techName]) return TECH_DESCRIPTIONS[techName];
  const norm = techName.toLowerCase().trim();
  const found = Object.entries(TECH_DESCRIPTIONS).find(
    ([k]) => {
      const kn = k.toLowerCase().trim();
      return kn === norm || norm.includes(kn) || kn.includes(norm);
    }
  );
  if (found) return found[1];
  return "I use this tool in my engineering workflow to build reliable, user-friendly software applications.";
}

// Helper to determine exact project usage for each technology without false substring positives
export function getProjectsForTech(techName: string, projects: Project[]): Project[] {
  const norm = techName.toLowerCase().trim();

  return projects.filter((p) =>
    p.techStack.some((t) => {
      const tn = t.toLowerCase().trim();
      if (norm === "react" || norm === "react js") return tn === "react" || tn === "react js";
      if (norm === "tailwind css" || norm === "tailwind") return tn.includes("tailwind");
      if (norm === "next.js" || norm === "next") return tn.includes("next");
      if (norm === "typescript") return tn.includes("typescript");
      if (norm === "javascript" || norm === "javascript (es6+)") return tn === "javascript";
      if (norm === "html5 / css3") return tn === "html" || tn === "css" || (tn.includes("html") && !tn.includes("bootstrap"));
      if (norm === "python") return tn === "python";
      if (norm === "java") return tn === "java";
      if (norm.includes("go")) return tn.includes("go");
      if (norm === "mysql") return tn === "mysql";
      if (norm === "sqlite") return tn === "sqlite";
      if (norm === "redis") return tn === "redis";
      if (norm === "docker") return tn === "docker";
      if (norm === "aws") return tn === "aws";
      if (norm === "vite") return tn === "vite";
      if (norm.includes("shadcn")) return tn.includes("shadcn");
      if (norm.includes("node")) return tn.includes("node");
      if (norm.includes("express")) return tn.includes("express");
      if (norm.includes("flask")) return tn.includes("flask");
      if (norm.includes("notion")) return tn.includes("notion");
      if (norm === "github actions" || norm === "github actions (ci/cd)") return tn.includes("github actions");
      if (norm === "git & github" || norm === "git") return (tn === "git" || tn === "git & github" || tn === "github") && !tn.includes("actions");
      if (norm.includes("three")) return tn.includes("three");
      if (norm.includes("webauthn")) return tn.includes("webauthn");
      if (norm.includes("scenebuilder")) return tn.includes("scenebuilder");
      if (norm.includes("bootstrap")) return tn.includes("bootstrap");
      if (norm.includes("render")) return tn.includes("render");
      if (norm.includes("daisyui")) return tn.includes("daisyui");
      if (norm === "reui") return tn.toLowerCase() === "reui";
      if (norm === "react bits") return tn.toLowerCase() === "react bits";
      if (norm === "magic ui") return tn.toLowerCase() === "magic ui";
      return tn === norm;
    })
  );
}

export function SkillsSection() {
  const { projects } = portfolioData;
  const [selectedTech, setSelectedTech] = React.useState<{
    name: string;
    projects: Project[];
  } | null>(null);

  // Horizontal row categories
  const categories: SkillCategory[] = [
    {
      index: "01",
      title: "Frontend Development",
      skills: [
        { name: "Next.js", level: "Advanced", category: "frontend", showCount: true },
        { name: "React", level: "Advanced", category: "frontend", showCount: true },
        { name: "TypeScript", level: "Advanced", category: "languages", showCount: true },
        { name: "JavaScript", level: "Advanced", category: "languages", showCount: true },
        { name: "HTML5 / CSS3", level: "Advanced", category: "languages", showCount: true },
        { name: "Tailwind CSS", level: "Advanced", category: "frontend", showCount: true },
        { name: "Shadcn UI", level: "Advanced", category: "frontend", showCount: true },
        { name: "Magic UI", level: "Proficient", category: "frontend", showCount: true },
        { name: "reUI", level: "Proficient", category: "frontend", showCount: true },
        { name: "React Bits", level: "Proficient", category: "frontend", showCount: true },
        { name: "Three.js", level: "Proficient", category: "frontend", showCount: true },
        { name: "DaisyUI", level: "Proficient", category: "frontend", showCount: true },
        { name: "Bootstrap", level: "Proficient", category: "frontend", showCount: true },
      ],
    },
    {
      index: "02",
      title: "Backend & APIs",
      skills: [
        { name: "Go (Golang)", level: "Proficient", category: "backend", showCount: true },
        { name: "Node.js", level: "Proficient", category: "backend", showCount: true },
        { name: "Express.js", level: "Proficient", category: "backend", showCount: true },
        { name: "Python", level: "Advanced", category: "languages", showCount: true },
        { name: "Flask", level: "Proficient", category: "backend", showCount: true },
        { name: "RESTful APIs", level: "Advanced", category: "backend", showCount: true },
        { name: "WebAuthn", level: "Proficient", category: "backend", showCount: true },
        { name: "Java", level: "Proficient", category: "languages", showCount: true },
      ],
    },
    {
      index: "03",
      title: "Database & Cloud Infrastructure",
      skills: [
        { name: "MySQL", level: "Proficient", category: "database", showCount: true },
        { name: "Redis", level: "Proficient", category: "database", showCount: true },
        { name: "SQLite", level: "Proficient", category: "database", showCount: true },
        { name: "Docker", level: "Familiar", category: "tools", showCount: true },
        { name: "AWS", level: "Proficient", category: "tools", showCount: true },
        { name: "Render", level: "Proficient", category: "tools", showCount: true },
      ],
    },
    {
      index: "04",
      title: "Development Tools",
      skills: [
        { name: "Git & GitHub", level: "Advanced", category: "tools", showCount: false },
        { name: "GitHub Actions", level: "Proficient", category: "tools", showCount: false },
        { name: "VS Code", level: "Advanced", category: "tools", showCount: false },
        { name: "Postman", level: "Proficient", category: "tools", showCount: false },
        { name: "Notion", level: "Advanced", category: "tools", showCount: false },
        { name: "SceneBuilder", level: "Proficient", category: "tools", showCount: false },
        { name: "Eclipse IDE", level: "Proficient", category: "tools", showCount: false },
        { name: "XAMPP", level: "Proficient", category: "tools", showCount: false },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="py-14 sm:py-16 lg:py-20 px-4 sm:px-6 max-w-7xl mx-auto w-full"
    >
        {/* Section Header */}
        <BlurFade delay={0.05}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 mb-6">
            <div className="flex flex-col gap-1.5 sm:gap-2 min-w-0 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase">
                <span>Tech Stacks & Tooling</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
                The tools I build with.
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Organized by category. Select any tool to see which projects use it.
              </p>
            </div>

            <div className="shrink-0 self-start sm:self-center">
              <InteractiveHoverButton
                text="All Skills"
                href="/skills"
                className="whitespace-nowrap"
              />
            </div>
          </div>
        </BlurFade>

        {/* Categorized Skills Section */}
        <BlurFade delay={0.1}>
          <div className="border-t border-border/40 divide-y divide-border/40">
            {categories.map((category) => (
              <div
                key={category.index}
                className="group/row mx-0 md:-mx-5 px-0 md:px-5 py-4 sm:py-5 md:py-6 rounded-2xl transition-all duration-300 md:hover:bg-card/50 md:hover:shadow-xs md:hover:border-border/60 border border-transparent flex flex-col md:flex-row md:items-start gap-3.5 md:gap-8"
              >
                {/* Left Category Label */}
                <div className="w-full md:w-56 shrink-0 flex items-baseline gap-2.5 pt-0.5">
                  <span className="text-xs font-mono font-semibold text-primary/80 group-hover/row:text-primary transition-colors">
                    {category.index}
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-foreground tracking-tight group-hover/row:text-foreground">
                    {category.title}
                  </span>
                </div>

                {/* Right Skill Chips */}
                <div className="flex-1 flex flex-wrap items-center gap-x-5 sm:gap-x-6 gap-y-2.5 sm:gap-y-3">
                  {category.skills.map((skill) => {
                    const matchedProjects = getProjectsForTech(
                      skill.name,
                      projects
                    );
                    const count = matchedProjects.length;
                    const isSelected = selectedTech?.name === skill.name;

                    const chipContent = (
                      <button
                        type="button"
                        onClick={() => {
                          if (isSelected) {
                            setSelectedTech(null);
                          } else if (category.index !== "04" && count > 0) {
                            setSelectedTech({
                              name: skill.name,
                              projects: matchedProjects,
                            });
                          }
                        }}
                        className={cn(
                          "group/chip inline-flex items-center gap-2 py-1 px-1.5 -mx-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer select-none",
                          isSelected
                            ? "text-primary font-semibold"
                            : "text-foreground/85 hover:text-foreground"
                        )}
                        aria-label={`${skill.name}${
                          count > 0 ? ` (used in ${count} projects)` : ""
                        }`}
                      >
                        <div className="shrink-0 group-hover/chip:scale-110 transition-transform duration-200">
                          {getTechIcon(skill.name)}
                        </div>
                        <span className="transition-colors group-hover/chip:text-primary">
                          {skill.name}
                        </span>

                        {category.index !== "04" && count > 0 && (
                          <span
                            className={cn(
                              "inline-flex items-center justify-center font-mono text-[10px] font-semibold transition-all duration-200 ml-0.5 min-w-4 h-4 px-1 rounded-full",
                              isSelected
                                ? "bg-primary text-primary-foreground border border-primary shadow-2xs"
                                : "bg-muted/80 text-muted-foreground border border-border/60 group-hover/chip:bg-primary/15 group-hover/chip:text-primary group-hover/chip:border-primary/30"
                            )}
                          >
                            {count}
                          </span>
                        )}
                      </button>
                    );

                    return (
                      <Popover key={skill.name}>
                        <PopoverTrigger
                          openOnHover
                          delay={80}
                          closeDelay={220}
                          render={chipContent}
                        />
                        <PopoverContent
                          side="bottom"
                          align="center"
                          sideOffset={8}
                          className="w-[min(20rem,calc(100vw-2rem))] sm:w-88 p-4 rounded-2xl border border-border/80 bg-card/95 backdrop-blur-xl text-card-foreground shadow-2xl relative overflow-hidden ring-1 ring-border/40"
                        >
                          {/* Subtle ambient lighting at the top */}
                          <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-20 bg-primary/10 blur-2xl pointer-events-none rounded-full" />

                          {/* Identity: Icon + Name */}
                          <div className="relative flex items-center gap-2 mb-2">
                            <div className="shrink-0">
                              {getTechIcon(skill.name)}
                            </div>
                            <h4 className="text-sm font-bold tracking-tight text-foreground truncate">
                              {skill.name}
                            </h4>
                          </div>

                          {/* Developer Note */}
                          <p
                            className={cn(
                              "relative text-xs text-muted-foreground leading-relaxed",
                              count > 0 && "mb-3"
                            )}
                          >
                            {getTechDescription(skill.name)}
                          </p>

                          {count > 0 && (
                            <>
                              {/* ReUI Divider */}
                              <div className="border-t border-border/40 my-2.5" />

                              {/* Used In Section */}
                              <div className="relative">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="font-mono text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                                    Used In Projects
                                  </span>
                                  <span className="font-mono text-[10px] font-bold text-primary bg-primary/10 px-1.5 py-0.5 rounded border border-primary/20">
                                    {count < 10 ? `0${count}` : count}
                                  </span>
                                </div>

                                <div className="space-y-1">
                                  {matchedProjects.map((proj) => (
                                    <Link
                                      key={proj.id}
                                      href={`/projects?id=${proj.id}#${proj.id}`}
                                      className="group/proj flex items-center justify-between py-1.5 transition-colors"
                                    >
                                      <span className="text-xs font-semibold text-foreground group-hover/proj:text-primary transition-colors truncate">
                                        {proj.title}
                                      </span>
                                      <ArrowUpRight className="size-3.5 text-primary/70 group-hover/proj:text-primary group-hover/proj:translate-x-0.5 group-hover/proj:-translate-y-0.5 transition-all shrink-0" />
                                    </Link>
                                  ))}
                                </div>
                              </div>

                              {/* Footer Bar */}
                              <div className="relative border-t border-border/40 pt-2.5 mt-3 flex items-center justify-start text-xs">
                                <Link
                                  href={`/projects?tech=${encodeURIComponent(skill.name)}#archive`}
                                  className="group/footer inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
                                >
                                  <span>Click to see them in Projects</span>
                                  <ArrowRight className="size-3.5 group-hover/footer:translate-x-0.5 transition-transform" />
                                </Link>
                              </div>
                            </>
                          )}
                        </PopoverContent>
                      </Popover>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </BlurFade>

        {/* Active Selection Feedback Panel */}
        {selectedTech && (
          <BlurFade delay={0.05}>
            <div className="mt-6 p-4 rounded-2xl border border-primary/30 bg-primary/5 backdrop-blur-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                <div className="flex items-center gap-2">
                  <div className="size-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-xs font-mono font-semibold uppercase text-primary">
                    {selectedTech.name}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground">
                  Used in {selectedTech.projects.length}{" "}
                  {selectedTech.projects.length === 1 ? "project" : "projects"}:{" "}
                  <span className="text-foreground font-semibold">
                    {selectedTech.projects.map((p) => p.title).join(" · ")}
                  </span>
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href={`/projects?tech=${encodeURIComponent(selectedTech.name)}#archive`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline underline-offset-4"
                >
                  <span>View in Projects</span>
                  <ArrowUpRight className="size-3.5" />
                </Link>

                <button
                  type="button"
                  onClick={() => setSelectedTech(null)}
                  className="p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors cursor-pointer"
                  aria-label="Clear active tool selection"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            </div>
          </BlurFade>
        )}
      </section>
  );
}
