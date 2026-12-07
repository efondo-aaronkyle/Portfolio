"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  Lock,
} from "lucide-react";
import { Icons } from "@/components/icons";
import { getTechIcon } from "@/components/sections/projects";
import { TiltedCard } from "@/components/reactbits/tilted-card";
import { cn } from "@/lib/utils";

// Area 01: Web Applications
interface WebProject {
  id: string;
  title: string;
  focus: string;
  url: string;
  image: string;
  role: string;
  githubUrl?: string;
  summary: string;
}

const WEB_PROJECTS: WebProject[] = [
  {
    id: "project-1",
    title: "Identity Provider",
    focus: "Authentication & Security",
    url: "https://idp.pup-taguig.edu.ph",
    image: "/IDP.png",
    role: "Frontend Developer",
    githubUrl: "https://github.com/Iskolutions-Capstone-Dev-Team/Identity-Provider",
    summary:
      "Central university account management system handling secure MFA logins, WebAuthn biometrics, and cross-platform session controls.",
  },
  {
    id: "project-2",
    title: "One Portal",
    focus: "Campus Portal Hub",
    url: "https://oneportal.pup-taguig.edu.ph",
    image: "/OP.png",
    role: "Frontend Developer",
    githubUrl: "https://github.com/Iskolutions-Capstone-Dev-Team/One-Portal",
    summary:
      "Unified university dashboard with interactive Three.js 3D campus hub and seamless single sign-on launchpad for student and faculty services.",
  },
  {
    id: "project-5",
    title: "Event Tracker",
    focus: "Event & Venue Scheduling",
    url: "https://event-tracker.onrender.com",
    image: "/EVENT_TRACKER.png",
    role: "Full-Stack Developer",
    githubUrl: "https://github.com/efondo-aaronkyle/Event-Tracker",
    summary:
      "Campus facility reservation and equipment booking web platform eliminating scheduling conflicts with automated reservation validation.",
  },
];

// Area 02: Transactional Platforms
interface PlatformProject {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  techs: string[];
  practices: string[];
  githubUrl: string;
  caseStudyUrl: string;
  features: string[];
}

const PLATFORM_PROJECTS: PlatformProject[] = [
  {
    id: "project-3",
    title: "Love Cee System",
    subtitle: "Point-of-Sale & Live Inventory Platform",
    image: "/LOVE_CEE.png",
    techs: ["React", "Node.js", "Express.js", "MySQL", "Docker", "Tailwind CSS"],
    practices: [
      "ACID transactions",
      "real-time stock sync",
      "RESTful API design",
      "containerized builds",
    ],
    githubUrl: "https://github.com/efondo-aaronkyle/_Love.cee-POS-Inventory-System",
    caseStudyUrl: "/projects?id=project-3#project-3",
    features: [
      "Real-time inventory deduction preventing overselling during booth pop-ups",
      "Normalized MySQL schemas tracking order lifecycles and sales revenue",
      "Responsive cashier UI engineered with React and Shadcn UI components",
    ],
  },
];

export function StackInPractice() {
  const [selectedWebIndex, setSelectedWebIndex] = React.useState(0);

  const currentWebProject = WEB_PROJECTS[selectedWebIndex];
  const currentPlatformProject = PLATFORM_PROJECTS[0];

  return (
    <div className="w-full flex flex-col gap-12 sm:gap-16 lg:gap-20">
      {/* =========================================================================
          SECTION 01: Web Application Development
         ========================================================================= */}
      <section className="relative w-full">
        {/* Subtle Decorative Background Glow */}
        <div className="pointer-events-none absolute -left-20 top-0 size-96 rounded-full bg-primary/5 blur-3xl" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start">
          {/* Left Column: Number + Title + Stack + Interactive Projects List */}
          <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5 lg:gap-6">
            <div className="flex flex-col gap-2.5 sm:gap-3">
              <div className="flex items-center gap-3.5 sm:gap-5">
                <span className="text-4xl sm:text-5xl lg:text-6xl font-black font-sans tracking-tighter select-none bg-gradient-to-br from-primary via-primary/90 to-primary/30 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(var(--primary-rgb),0.3)] shrink-0">
                  01
                </span>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground leading-tight">
                  Web Application Development
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Building responsive web interfaces, reusable components, and interactive pages.
              </p>
            </div>

            {/* Core Tech Stack Badges */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-0.5 sm:pt-1">
              {[
                { name: "React", icon: "React" },
                { name: "JavaScript", icon: "JavaScript" },
                { name: "Tailwind CSS", icon: "Tailwind CSS" },
                { name: "Shadcn UI", icon: "Shadcn UI" },
                { name: "reUI", icon: "reui" },
                { name: "Three.js", icon: "Three.js" },
              ].map((tech) => (
                <div
                  key={tech.name}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-border/60 bg-card/60 text-xs font-medium text-foreground/90 shadow-2xs hover:border-border transition-colors"
                >
                  <span className="size-4 flex items-center justify-center shrink-0">
                    {getTechIcon(tech.icon)}
                  </span>
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>

            {/* Practices Tagline */}
            <div className="text-[11px] font-mono text-muted-foreground/80 tracking-wide border-b border-border/40 pb-3.5 lg:pb-4">
              responsive interfaces / reusable components / accessible layouts
            </div>

            {/* Interactive "USED IN" Switcher: Compact Horizontal Pills on < lg, Vertical List on lg+ */}
            <div className="flex flex-col gap-2 lg:gap-1 pt-0.5 lg:pt-1">
              <span className="text-[10.5px] lg:text-xs font-mono uppercase tracking-widest text-muted-foreground/80 lg:mb-1">
                Used In
              </span>

              {/* Mobile & Tablet Compact Pill Switcher (< lg) */}
              <div className="flex lg:hidden flex-wrap items-center gap-1.5">
                {WEB_PROJECTS.map((proj, idx) => {
                  const isSelected = selectedWebIndex === idx;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setSelectedWebIndex(idx)}
                      className={cn(
                        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer select-none",
                        isSelected
                          ? "bg-primary text-primary-foreground border-primary shadow-xs font-semibold"
                          : "bg-card/60 border-border/60 text-muted-foreground hover:text-foreground hover:border-border"
                      )}
                    >
                      <span>{proj.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Desktop Vertical Interactive List (lg+) */}
              <div className="hidden lg:flex flex-col divide-y divide-border/40 border-t border-b border-border/40">
                {WEB_PROJECTS.map((proj, idx) => {
                  const isSelected = selectedWebIndex === idx;

                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setSelectedWebIndex(idx)}
                      onMouseEnter={() => setSelectedWebIndex(idx)}
                      className={cn(
                        "group w-full py-3.5 flex items-center justify-between text-left transition-all duration-200 cursor-pointer select-none",
                        isSelected
                          ? "text-primary"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <span
                        className={cn(
                          "text-sm sm:text-base font-semibold tracking-tight transition-colors",
                          isSelected
                            ? "text-primary font-bold"
                            : "group-hover:text-foreground"
                        )}
                      >
                        {proj.title}
                      </span>

                      <ArrowUpRight
                        className={cn(
                          "size-4 transition-all duration-200 shrink-0",
                          isSelected
                            ? "text-primary translate-x-0.5 -translate-y-0.5 opacity-100"
                            : "text-muted-foreground/50 opacity-60 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Realistic Browser Mockup with ReactBits 3D Tilt */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <TiltedCard
              rotateAmplitude={8}
              scaleOnHover={1.015}
              className="w-full"
            >
              <div className="w-full rounded-2xl border border-border bg-card dark:bg-[#141418]/95 shadow-xl dark:shadow-2xl overflow-hidden backdrop-blur-md transition-all hover:border-foreground/30 hover:shadow-foreground/5 hover:shadow-2xl">
                {/* Browser Header / Safari Chrome Bar */}
                <div className="px-3 py-2 sm:px-4 sm:py-3 border-b border-border/60 bg-muted/60 dark:bg-muted/20 flex items-center justify-between gap-2.5 sm:gap-3">
                  {/* Traffic Light Window Controls */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="size-2.5 sm:size-3 rounded-full bg-red-500/80 border border-red-600/40 inline-block" />
                    <span className="size-2.5 sm:size-3 rounded-full bg-yellow-500/80 border border-yellow-600/40 inline-block" />
                    <span className="size-2.5 sm:size-3 rounded-full bg-green-500/80 border border-green-600/40 inline-block" />
                  </div>

                  {/* URL Address Bar */}
                  <div className="flex-1 max-w-md mx-auto flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-lg bg-background dark:bg-background/60 border border-border/60 dark:border-border/50 text-[10.5px] sm:text-[11px] font-mono text-foreground/80 dark:text-muted-foreground select-none truncate shadow-xs">
                    <Lock className="size-3 text-emerald-600 dark:text-emerald-500 shrink-0" />
                    <span className="truncate">{currentWebProject.url}</span>
                  </div>

                  {/* Balanced spacer for centered URL bar */}
                  <div className="hidden sm:block w-10 shrink-0" aria-hidden="true" />
                </div>

                {/* Viewport Screen with Crossfade Animation */}
                <div className="relative w-full aspect-[1535/742] bg-[#FAFAFA] dark:bg-[#0C0C0F] overflow-hidden flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentWebProject.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
                      className="relative size-full"
                    >
                      <Image
                        src={currentWebProject.image}
                        alt={currentWebProject.title}
                        fill
                        priority
                        className="object-contain"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </TiltedCard>

            {/* Mockup Bottom Controls & Case Study Jump */}
            <div className="px-1 sm:px-2 pt-1 flex items-center justify-between sm:justify-end gap-3 text-xs">
              {/* Action Links */}
              <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto">
                {currentWebProject.githubUrl && (
                  <Link
                    href={currentWebProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors font-mono"
                  >
                    <Icons.gitHub className="size-3.5" />
                    <span>Repository</span>
                  </Link>
                )}
                <Link
                  href={`/projects?id=${currentWebProject.id}#${currentWebProject.id}`}
                  className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline underline-offset-4 transition-colors font-semibold"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 02: Full-Stack Platforms & Transactional Systems
         ========================================================================= */}
      <section className="relative w-full pt-10 border-t border-border/40 lg:pt-0 lg:border-t-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start">
          {/* Left Column: Device Showcase Frame with ReactBits 3D Tilt */}
          <div className="lg:col-span-7 flex flex-col gap-3 order-2 lg:order-1">
            <TiltedCard
              rotateAmplitude={8}
              scaleOnHover={1.015}
              className="w-full"
            >
              <div className="w-full rounded-2xl border border-border bg-card dark:bg-[#141418]/95 shadow-xl dark:shadow-2xl overflow-hidden backdrop-blur-md transition-all hover:border-foreground/30 hover:shadow-foreground/5 hover:shadow-2xl">
                {/* App Frame Header */}
                <div className="px-3 py-2 sm:px-4 sm:py-3 border-b border-border/60 bg-muted/60 dark:bg-muted/20 flex items-center justify-between gap-2.5 sm:gap-3">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="size-2.5 sm:size-3 rounded-full bg-red-500/80 border border-red-600/40 inline-block" />
                    <span className="size-2.5 sm:size-3 rounded-full bg-yellow-500/80 border border-yellow-600/40 inline-block" />
                    <span className="size-2.5 sm:size-3 rounded-full bg-green-500/80 border border-green-600/40 inline-block" />
                  </div>

                  <div className="flex-1 max-w-xs mx-auto flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-lg bg-background dark:bg-background/60 border border-border/60 dark:border-border/50 text-[10.5px] sm:text-[11px] font-mono text-foreground/80 dark:text-muted-foreground select-none truncate shadow-xs">
                    <span className="truncate">love-cee-pos.app — Live Inventory</span>
                  </div>

                  {/* Balanced spacer for centered title bar */}
                  <div className="hidden sm:block w-10 shrink-0" aria-hidden="true" />
                </div>

                {/* Viewport Screen */}
                <div className="relative w-full aspect-[1535/742] bg-[#FAFAFA] dark:bg-[#0C0C0F] overflow-hidden flex items-center justify-center">
                  <Image
                    src={currentPlatformProject.image}
                    alt={currentPlatformProject.title}
                    fill
                    priority
                    className="object-contain"
                  />
                </div>
              </div>
            </TiltedCard>

            {/* Bottom Project Details Bar */}
            <div className="px-1 sm:px-2 pt-1 flex items-center justify-between sm:justify-end gap-3 text-xs">
              <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto">
                <Link
                  href={currentPlatformProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors font-mono"
                >
                  <Icons.gitHub className="size-3.5" />
                  <span>Repository</span>
                </Link>
                <Link
                  href={currentPlatformProject.caseStudyUrl}
                  className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline underline-offset-4 transition-colors font-semibold"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Number + Title + Details + Practices */}
          <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5 lg:gap-6 order-1 lg:order-2">
            <div className="flex flex-col gap-2.5 sm:gap-3">
              <div className="flex items-center gap-3.5 sm:gap-5">
                <span className="text-4xl sm:text-5xl lg:text-6xl font-black font-sans tracking-tighter select-none bg-gradient-to-br from-primary via-primary/90 to-primary/30 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(var(--primary-rgb),0.3)] shrink-0">
                  02
                </span>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground leading-tight">
                  Full-Stack Platforms & Business Systems
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Developing real-time inventory systems, reliable databases that keep transactions accurate, and secure web platforms for everyday business operations.
              </p>
            </div>

            {/* Core Tech Stack Badges */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-0.5 sm:pt-1">
              {[
                { name: "Node.js", icon: "Node.js" },
                { name: "Express.js", icon: "Express.js" },
                { name: "Go (Golang)", icon: "Go (Golang)" },
                { name: "MySQL", icon: "MySQL" },
                { name: "Redis", icon: "Redis" },
                { name: "Docker", icon: "Docker" },
                { name: "Java", icon: "Java" },
              ].map((tech) => (
                <div
                  key={tech.name}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-border/60 bg-card/60 text-xs font-medium text-foreground/90 shadow-2xs hover:border-border transition-colors"
                >
                  <span className="size-4 flex items-center justify-center shrink-0">
                    {getTechIcon(tech.icon)}
                  </span>
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>

            {/* Practices Tagline */}
            <div className="text-[11px] font-mono text-muted-foreground/80 tracking-wide">
              accurate transactions / live stock updates / secure REST APIs / containerized deployments
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 03: Automation, CLI Tools & Cloud Infrastructure
         ========================================================================= */}
      <section className="relative w-full pt-10 border-t border-border/40 lg:pt-0 lg:border-t-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start">
          {/* Left Column: Number + Title + Stack + Description */}
          <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5 lg:gap-6">
            <div className="flex flex-col gap-2.5 sm:gap-3">
              <div className="flex items-center gap-3.5 sm:gap-5">
                <span className="text-4xl sm:text-5xl lg:text-6xl font-black font-sans tracking-tighter select-none bg-gradient-to-br from-primary via-primary/90 to-primary/30 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(var(--primary-rgb),0.3)] shrink-0">
                  03
                </span>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground leading-tight">
                  Automation, Developer Tools & Cloud CI/CD
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Building task automation tools that work offline and auto-sync to cloud platforms like Notion, backed by automated testing and deployment pipelines.
              </p>
            </div>

            {/* Core Tech Stack Badges */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-0.5 sm:pt-1">
              {[
                { name: "Python", icon: "Python" },
                { name: "Notion API", icon: "Notion" },
                { name: "GitHub Actions", icon: "GitHub" },
                { name: "Docker", icon: "Docker" },
                { name: "AWS", icon: "AWS" },
                { name: "SQLite", icon: "SQLite" },
              ].map((tech) => (
                <div
                  key={tech.name}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-border/60 bg-card/60 text-xs font-medium text-foreground/90 shadow-2xs hover:border-border transition-colors"
                >
                  <span className="size-4 flex items-center justify-center shrink-0">
                    {getTechIcon(tech.icon)}
                  </span>
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>

            {/* Practices Tagline */}
            <div className="text-[11px] font-mono text-muted-foreground/80 tracking-wide">
              offline data caching / automatic cloud sync / automated testing & deploy / zero data loss
            </div>
          </div>

          {/* Right Column: Project Showcase Frame with ReactBits 3D Tilt */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <TiltedCard
              rotateAmplitude={8}
              scaleOnHover={1.015}
              className="w-full"
            >
              <div className="w-full rounded-2xl border border-border bg-card dark:bg-[#141418]/95 shadow-xl dark:shadow-2xl overflow-hidden backdrop-blur-md transition-all hover:border-foreground/30 hover:shadow-foreground/5 hover:shadow-2xl">
                {/* Window Chrome Header */}
                <div className="px-3 py-2 sm:px-4 sm:py-3 border-b border-border/60 bg-muted/60 dark:bg-muted/20 flex items-center justify-between gap-2.5 sm:gap-3">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="size-2.5 sm:size-3 rounded-full bg-red-500/80 border border-red-600/40 inline-block" />
                    <span className="size-2.5 sm:size-3 rounded-full bg-yellow-500/80 border border-yellow-600/40 inline-block" />
                    <span className="size-2.5 sm:size-3 rounded-full bg-green-500/80 border border-green-600/40 inline-block" />
                  </div>

                  <div className="flex-1 max-w-xs mx-auto flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-lg bg-background dark:bg-background/60 border border-border/60 dark:border-border/50 text-[10.5px] sm:text-[11px] font-mono text-foreground/80 dark:text-muted-foreground select-none truncate shadow-xs">
                    <span className="truncate">notion_task.py — Automation Tool</span>
                  </div>

                  {/* Balanced spacer for centered title bar */}
                  <div className="hidden sm:block w-10 shrink-0" aria-hidden="true" />
                </div>

                {/* Viewport: Full Real Screenshot */}
                <div className="relative w-full aspect-[1535/832] bg-[#0C0C0F] overflow-hidden flex items-center justify-center">
                  <Image
                    src="/NOTION_TASK.png"
                    alt="Notion Task Script Screenshot"
                    fill
                    priority
                    className="object-contain"
                  />
                </div>
              </div>
            </TiltedCard>

            {/* Bottom Footer */}
            <div className="px-1 sm:px-2 pt-1 flex items-center justify-between sm:justify-end gap-3 text-xs">
              <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto">
                <Link
                  href="https://github.com/Aaron-El/notion-task-script"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors font-mono"
                >
                  <Icons.gitHub className="size-3.5" />
                  <span>Repository</span>
                </Link>
                <Link
                  href="/projects?id=project-4#project-4"
                  className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline underline-offset-4 font-semibold"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default StackInPractice;
