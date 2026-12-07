"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";
import { useMounted } from "@/hooks/use-mounted";
import { type Project } from "@/data/portfolio";
import CardSwap, { Card, type CardSwapHandle } from "@/components/reactbits/card-swap";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { getTechIcon } from "@/components/sections/projects";
import { ProjectCaseStudyDialog } from "@/components/sections/project-case-study-dialog";
import { cn } from "@/lib/utils";
import {
  ArrowDown,
  ArrowUpRight,
  Calendar,
  Laptop,
  Terminal,
} from "lucide-react";

interface ProjectsHeroProps {
  projects: Project[];
}

function getCategoryShortLabel(project: Project): string {
  const title = project.title.toLowerCase();

  if (project.id === "project-1" || title.includes("identity")) {
    return "Authentication & Security";
  }
  if (project.id === "project-2" || title.includes("one portal") || title.includes("portal")) {
    return "Campus Portal";
  }
  if (project.id === "project-3" || title.includes("pos") || title.includes("love.cee") || title.includes("love cee")) {
    return "POS & Inventory";
  }
  if (project.id === "project-4" || title.includes("cli") || title.includes("notion")) {
    return "Task Automation";
  }
  if (project.id === "project-5" || title.includes("event tracker")) {
    return "Event Scheduling";
  }
  if (project.id === "project-6" || title.includes("vehix")) {
    return "Vehicle Rental System";
  }
  return project.focus || "Software System";
}

export function ProjectsHero({ projects }: ProjectsHeroProps) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [caseStudyOpen, setCaseStudyOpen] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);
  const cardSwapRef = React.useRef<CardSwapHandle>(null);

  const { resolvedTheme } = useTheme();
  const mounted = useMounted();
  const currentTheme = mounted && resolvedTheme === "light" ? "light" : "dark";

  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const activeProject = projects[activeIndex] || projects[0];

  const handleSelectProject = (idx: number) => {
    if (idx === activeIndex) return;
    setActiveIndex(idx);
    cardSwapRef.current?.goToIndex(idx);
  };

  return (
    <section id="projects-hero" className="relative w-full pt-6 pb-12 sm:pt-8 sm:pb-16 border-b border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-mono text-muted-foreground mb-5 sm:mb-8"
        >
          <Link
            href="/"
            className="hover:text-foreground transition-colors"
          >
            Home
          </Link>
          <span className="text-muted-foreground/40">/</span>
          <span className="text-foreground font-medium">Projects</span>
        </nav>

        {/* Hero Main Grid: Headline -> CardSwap -> Index on Mobile/Tablet; 2-Column Split on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-x-10 lg:gap-y-0 items-start">
          {/* Block 1: Bold Editorial Headline */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
            <h1 className="text-3xl sm:text-5xl lg:text-5.5xl font-bold tracking-tight text-foreground leading-[1.08] mb-0 lg:mb-8">
              <span>Featured Systems,</span>
              <br />
              <span className="italic font-serif font-normal text-primary">
                built with purpose.
              </span>
            </h1>
          </div>

          {/* Block 2: 3D Interactive CardStack (Directly under headline on Mobile/Tablet, Right Column on Desktop) */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2 relative flex items-stretch lg:self-stretch">
            {/* 3D Interactive CardStack Container */}
            <div className="w-full flex-1 flex items-center justify-center h-[285px] sm:h-[410px] md:h-[460px] lg:h-auto lg:min-h-[560px]">
              <CardSwap
                ref={cardSwapRef}
                theme={currentTheme}
                width={500}
                height={350}
                cardDistance={isMobile ? 24 : 46}
                verticalDistance={isMobile ? 22 : 36}
                depth={isMobile ? 48 : 68}
                skewAmount={4}
                visibleCards={isMobile ? 3 : 4}
                delay={4500}
                autoplay={false}
                pauseOnHover={true}
                draggable={true}
                onCardClick={(index) => {
                  if (index === activeIndex) {
                    setCaseStudyOpen(true);
                  }
                }}
                onChange={(index) => setActiveIndex(index)}
                className="w-full h-full cursor-pointer"
              >
                {projects.map((proj) => (
                  <Card
                    key={proj.id}
                    className="p-3.5 sm:p-4 flex flex-col gap-2 h-full border border-border/70 select-none"
                  >
                    {/* Card Window Header */}
                    <div className="flex items-center justify-between border-b border-border/50 pb-2 mb-1.5">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="size-2.5 rounded-full bg-red-500/80 inline-block" />
                          <span className="size-2.5 rounded-full bg-yellow-500/80 inline-block" />
                          <span className="size-2.5 rounded-full bg-emerald-500/80 inline-block" />
                        </div>
                        <span className="text-xs font-mono font-medium text-foreground truncate ml-1">
                          {proj.id === "project-1"
                            ? "Identity-Provider"
                            : proj.id === "project-2"
                            ? "One Portal"
                            : proj.title}
                        </span>
                      </div>

                      <Badge variant="outline" className="text-[10px] font-mono shrink-0">
                        {proj.year}
                      </Badge>
                    </div>

                    {/* Card Visual Content */}
                    <div className="w-full">
                      {proj.image ? (
                        // Real Screenshot Preview for all systems
                        <div className="relative w-full h-[195px] sm:h-[210px] rounded-lg overflow-hidden border border-border/60 bg-muted/40">
                          <Image
                            src={proj.image}
                            alt={proj.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 500px"
                            className="object-cover object-top"
                            priority={proj.id === "project-1" || proj.id === "project-2"}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                          <div className="absolute bottom-2 right-2 flex items-center justify-end">
                            <Badge className="bg-primary/90 text-primary-foreground text-[10px] font-mono shrink-0 shadow-sm">
                              {getCategoryShortLabel(proj)}
                            </Badge>
                          </div>
                        </div>
                      ) : proj.id === "project-4" ? (
                        // Notion CLI Terminal View
                        <div className="rounded-lg border border-[#2A2A30] bg-[#0C0C0F] p-3 text-[#F4F4F5] font-mono text-[11px] space-y-1.5 h-[195px] sm:h-[210px] flex flex-col justify-center">
                          <div className="flex items-center gap-1.5 text-[#F4F4F5] font-semibold">
                            <Terminal className="size-3.5 shrink-0" />
                            <span>python notion_sync.py --mode offline-first</span>
                          </div>
                          <div className="text-[#A0A0A8] pl-4 space-y-0.5 text-[10px]">
                            <div>[INFO] Reading local JSON datastore...</div>
                            <div className="text-[#CECED4]">
                              [CACHE] 14 offline task entries ready.
                            </div>
                            <div className="text-[#E4E4E8]">
                              [API] Authenticating with Notion API...
                            </div>
                            <div className="text-emerald-400 font-bold">
                              [SUCCESS] 14 tasks synced (0 conflicts).
                            </div>
                          </div>
                          <div className="text-[#8A8A92] pt-1.5 border-t border-[#2A2A30] text-[9px] flex justify-between">
                            <span>Offline-First Storage</span>
                            <span>Latency: 142ms</span>
                          </div>
                        </div>
                      ) : proj.id === "project-3" ? (
                        // POS Telemetry View
                        <div className="rounded-lg border border-border/70 bg-background/80 p-3 space-y-2 h-[195px] sm:h-[210px] flex flex-col justify-center">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-foreground">
                              {proj.title}
                            </span>
                            <Badge variant="secondary" className="text-[9px] text-emerald-500 gap-1">
                              <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              Active Telemetry
                            </Badge>
                          </div>
                          <div className="grid grid-cols-3 gap-1.5 text-center">
                            <div className="p-2 rounded-md bg-muted/50 border border-border/40">
                              <div className="text-[8px] font-mono text-muted-foreground uppercase">
                                Audits
                              </div>
                              <div className="text-xs font-bold text-foreground">
                                Real-Time
                              </div>
                            </div>
                            <div className="p-2 rounded-md bg-muted/50 border border-border/40">
                              <div className="text-[8px] font-mono text-muted-foreground uppercase">
                                Drift
                              </div>
                              <div className="text-xs font-bold text-emerald-500">
                                0.00%
                              </div>
                            </div>
                            <div className="p-2 rounded-md bg-muted/50 border border-border/40">
                              <div className="text-[8px] font-mono text-muted-foreground uppercase">
                                Stock
                              </div>
                              <div className="text-xs font-bold text-foreground">
                                1,240 SKU
                              </div>
                            </div>
                          </div>
                          <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed">
                            {proj.description}
                          </p>
                        </div>
                      ) : proj.id === "project-6" ? (
                        // VehixRentals View
                        <div className="rounded-lg border border-border/70 bg-background/80 p-3 space-y-2 h-[195px] sm:h-[210px] flex flex-col justify-center">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                              <Laptop className="size-3.5 text-primary" />
                              <span className="text-xs font-bold text-foreground">
                                VehixRentals Desktop
                              </span>
                            </div>
                            <Badge variant="outline" className="text-[9px]">
                              Desktop Application
                            </Badge>
                          </div>
                          <div className="grid grid-cols-3 gap-1.5 text-center">
                            <div className="p-2 rounded-md bg-muted/50 border border-border/40">
                              <div className="text-[8px] font-mono text-muted-foreground uppercase">
                                Fleet
                              </div>
                              <div className="text-xs font-bold text-foreground">
                                28 Vehicles
                              </div>
                            </div>
                            <div className="p-2 rounded-md bg-muted/50 border border-border/40">
                              <div className="text-[8px] font-mono text-muted-foreground uppercase">
                                Security
                              </div>
                              <div className="text-xs font-bold text-emerald-500">
                                RBAC
                              </div>
                            </div>
                            <div className="p-2 rounded-md bg-muted/50 border border-border/40">
                              <div className="text-[8px] font-mono text-muted-foreground uppercase">
                                Database
                              </div>
                              <div className="text-xs font-bold text-foreground">
                                MySQL
                              </div>
                            </div>
                          </div>
                          <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed">
                            {proj.description}
                          </p>
                        </div>
                      ) : (
                        // Event Tracker View
                        <div className="rounded-lg border border-border/70 bg-background/80 p-3 space-y-2 h-[195px] sm:h-[210px] flex flex-col justify-center">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                              <Calendar className="size-3.5 text-primary" />
                              <span className="text-xs font-bold text-foreground">
                                {proj.title}
                              </span>
                            </div>
                            <Badge variant="secondary" className="text-[9px]">
                              Campus Scheduling
                            </Badge>
                          </div>
                          <div className="p-2 rounded-md bg-muted/50 border border-border/40 flex items-center justify-between text-[11px] text-muted-foreground">
                            <span>Venue Reservations & Equipment</span>
                            <span className="text-emerald-500 font-semibold text-[10px]">
                              Active
                            </span>
                          </div>
                          <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed">
                            {proj.description || proj.tagline}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Card Footer: Compact Single-Row Tech Stack Badges (prevents bottom clipping) */}
                    <div className="flex flex-wrap items-center gap-1 overflow-hidden">
                      {proj.techStack.slice(0, 5).map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="gap-1 text-[10px] font-medium bg-background/80 py-0.5 px-2"
                        >
                          {getTechIcon(tech)}
                          <span>{tech}</span>
                        </Badge>
                      ))}
                      {proj.techStack.length > 5 && (
                        <Badge
                          variant="outline"
                          className="text-[10px] font-mono bg-muted/50 text-muted-foreground py-0.5 px-2"
                        >
                          +{proj.techStack.length - 5}
                        </Badge>
                      )}
                    </div>
                  </Card>
                ))}
              </CardSwap>
            </div>

            {/* Far Right Vertical Number Capsule Rail (Desktop only) */}
            <div className="hidden xl:flex flex-col items-center justify-center pl-4 select-none">
              <div className="rounded-full border border-border/70 bg-card/80 backdrop-blur-md p-1.5 shadow-xl flex flex-col items-center gap-1.5">
                {projects.map((proj, dotIdx) => {
                  const isDotActive = dotIdx === activeIndex;
                  const dotNum = String(dotIdx + 1).padStart(2, "0");

                  return (
                    <Tooltip key={proj.id}>
                      <TooltipTrigger
                        render={
                          <button
                            type="button"
                            onClick={() => handleSelectProject(dotIdx)}
                            className={cn(
                              "relative size-7 rounded-full flex items-center justify-center text-[10px] font-mono transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                              isDotActive
                                ? "text-primary-foreground font-bold"
                                : "text-muted-foreground/60 hover:text-foreground"
                            )}
                            aria-label={`Go to project ${dotNum}: ${proj.title}`}
                          >
                            {isDotActive && (
                              <span className="absolute inset-0 rounded-full bg-primary" />
                            )}
                            <span className="relative z-10">{dotNum}</span>
                          </button>
                        }
                      />
                      <TooltipContent side="left" className="text-xs font-mono">
                        {dotNum}: {proj.title}
                      </TooltipContent>
                    </Tooltip>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Block 3: Interactive Numbered Projects Index + Quick Jump (Below CardSwap on Mobile/Tablet, Left Col Row 2 on Desktop) */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 flex flex-col justify-between">
            <div className="border-t border-b border-border/50 divide-y divide-border/40">
              {projects.map((proj, idx) => {
                const isSelected = idx === activeIndex;
                const itemNum = String(idx + 1).padStart(2, "0");

                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => handleSelectProject(idx)}
                    onMouseEnter={() => handleSelectProject(idx)}
                    className={cn(
                      "w-full py-3 sm:py-3.5 lg:py-4 text-left flex items-center justify-between gap-3 transition-all duration-200 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm px-1",
                      isSelected
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                    aria-label={`Select ${proj.title}`}
                    aria-current={isSelected ? "true" : undefined}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={cn(
                          "text-xs font-mono transition-colors shrink-0",
                          isSelected
                            ? "text-primary font-bold"
                            : "text-muted-foreground/60 group-hover:text-foreground"
                        )}
                      >
                        {itemNum}
                      </span>
                      <span
                        className={cn(
                          "text-sm sm:text-base font-semibold tracking-tight truncate transition-colors",
                          isSelected
                            ? "text-foreground"
                            : "text-muted-foreground group-hover:text-foreground"
                        )}
                      >
                        {proj.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <Badge
                        variant={isSelected ? "default" : "outline"}
                        className="text-[10px] font-mono hidden sm:inline-flex"
                      >
                        {getCategoryShortLabel(proj)}
                      </Badge>
                      <ArrowUpRight
                        className={cn(
                          "size-3.5 sm:size-4 transition-all duration-200",
                          isSelected
                            ? "text-primary translate-x-0.5 -translate-y-0.5 opacity-100"
                            : "opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        )}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quick jump to complete archive */}
            <div className="mt-6 lg:mt-8 pt-2">
              <a
                href="#archive"
                className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors group"
              >
                <span>View all projects</span>
                <ArrowDown className="size-3.5 transition-transform group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Case Study Modal Dialog */}
      <ProjectCaseStudyDialog
        project={activeProject}
        open={caseStudyOpen}
        onOpenChange={setCaseStudyOpen}
      />
    </section>
  );
}
