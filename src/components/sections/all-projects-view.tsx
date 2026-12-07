"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { portfolioData, type Project } from "@/data/portfolio";
import { getTechIcon } from "@/components/sections/projects";
import { ProjectsHero } from "@/components/sections/projects-hero";
import { ProjectCaseStudyDialog } from "@/components/sections/project-case-study-dialog";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Safari } from "@/components/magicui/safari";
import { buttonVariants } from "@/components/ui/button";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import {
  ArrowUp,
  ArrowUpRight,
  Code2,
  ExternalLink,
  Laptop,
  Search,
  Smartphone,
  X,
} from "lucide-react";

type CategoryFilter = "all" | "featured" | "web" | "tools";

export function AllProjectsView() {
  const { projects } = portfolioData;
  const searchParams = useSearchParams();
  const projectIdParam = searchParams.get("id") || searchParams.get("project");
  const techParam = searchParams.get("tech");

  const [selectedCategory, setSelectedCategory] =
    React.useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = React.useState(
    () => searchParams.get("tech") || ""
  );
  const [closedModalId, setClosedModalId] = React.useState<string | null>(null);
  const [activeModalProject, setActiveModalProject] =
    React.useState<Project | null>(null);
  const [carouselApi, setCarouselApi] = React.useState<CarouselApi>();
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [slideCount, setSlideCount] = React.useState(0);

  // If a project is specified in the URL and hasn't been dismissed, display its dialog
  const urlProject = React.useMemo(() => {
    if (!projectIdParam || closedModalId === projectIdParam) return null;
    return (
      projects.find(
        (p) =>
          p.id.toLowerCase() === projectIdParam.toLowerCase() ||
          p.title.toLowerCase() === projectIdParam.toLowerCase()
      ) || null
    );
  }, [projectIdParam, closedModalId, projects]);

  const selectedModalProject = activeModalProject ?? urlProject;

  // Handle tech query param deep linking (scroll down to archive)
  React.useEffect(() => {
    if (techParam) {
      const timer = setTimeout(() => {
        setSearchQuery(techParam);
        const archiveEl = document.getElementById("archive");
        if (archiveEl) {
          archiveEl.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [techParam]);

  // Handle direct project link & scroll smoothly to targeted card
  React.useEffect(() => {
    if (projectIdParam) {
      const timer = setTimeout(() => {
        const cardEl = document.getElementById(projectIdParam);
        if (cardEl) {
          cardEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [projectIdParam]);

  // Categorize helper
  const isWebProject = (p: Project) => {
    const title = p.title.toLowerCase();
    const focus = (p.focus || "").toLowerCase();
    return (
      p.id === "project-1" ||
      p.id === "project-2" ||
      title.includes("pos") ||
      title.includes("event tracker") ||
      focus.includes("web")
    );
  };

  const isToolsProject = (p: Project) => {
    const title = p.title.toLowerCase();
    return (
      title.includes("cli") ||
      title.includes("notion") ||
      title.includes("vehix") ||
      title.includes("tool") ||
      title.includes("desktop")
    );
  };

  // Filtered project list
  const filteredProjects = React.useMemo(() => {
    return projects.filter((project) => {
      // Category filter
      if (selectedCategory === "featured" && !project.featured) return false;
      if (selectedCategory === "web" && !isWebProject(project)) return false;
      if (selectedCategory === "tools" && !isToolsProject(project))
        return false;

      // Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesTitle = project.title.toLowerCase().includes(query);
        const matchesDesc = (
          project.description +
          " " +
          (project.summary || "") +
          " " +
          (project.tagline || "") +
          " " +
          (project.focus || "")
        )
          .toLowerCase()
          .includes(query);
        const matchesTech = project.techStack.some((t) =>
          t.toLowerCase().includes(query)
        );
        return matchesTitle || matchesDesc || matchesTech;
      }

      return true;
    });
  }, [projects, selectedCategory, searchQuery]);

  const categoryCounts = React.useMemo(() => {
    return {
      all: projects.length,
      featured: projects.filter((p) => p.featured).length,
      web: projects.filter(isWebProject).length,
      tools: projects.filter(isToolsProject).length,
    };
  }, [projects]);

  React.useEffect(() => {
    if (!carouselApi) return;

    const update = () => {
      setSlideCount(carouselApi.scrollSnapList().length);
      setCurrentSlide(carouselApi.selectedScrollSnap());
    };

    update();
    carouselApi.on("select", update);
    carouselApi.on("reInit", update);

    return () => {
      carouselApi.off("select", update);
      carouselApi.off("reInit", update);
    };
  }, [carouselApi]);

  React.useEffect(() => {
    if (!carouselApi) return;
    carouselApi.reInit();
    carouselApi.scrollTo(0);
  }, [carouselApi, selectedCategory, searchQuery]);

  React.useEffect(() => {
    if (!carouselApi || !projectIdParam) return;
    const matchIdx = filteredProjects.findIndex(
      (p) =>
        p.id.toLowerCase() === projectIdParam.toLowerCase() ||
        p.title.toLowerCase() === projectIdParam.toLowerCase()
    );
    if (matchIdx >= 0) {
      carouselApi.scrollTo(matchIdx);
    }
  }, [carouselApi, projectIdParam, filteredProjects]);

  const renderProjectCard = (proj: Project, includeId: boolean) => (
    <div
      id={includeId ? proj.id : undefined}
      className="scroll-mt-24 h-full rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm p-4 sm:p-6 lg:p-7 hover:border-border transition-all shadow-xs hover:shadow-md flex flex-col justify-between gap-5 sm:gap-6 group"
    >
      <div className="flex flex-col gap-4">
        {/* Top Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {proj.status && (
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-mono rounded-full bg-muted text-muted-foreground border border-border/50">
                <span
                  className={cn(
                    "size-1.5 rounded-full shrink-0",
                    proj.status.toLowerCase().includes("complete")
                      ? "bg-emerald-500"
                      : proj.status.toLowerCase().includes("develop")
                      ? "bg-blue-500"
                      : "bg-muted-foreground"
                  )}
                />
                {proj.status}
              </span>
            )}
          </div>

          {proj.focus && (
            <span className="text-[11px] font-mono text-muted-foreground/80 truncate max-w-[165px] sm:max-w-[220px]">
              {proj.focus}
            </span>
          )}
        </div>

        {/* Title & Description */}
        <div>
          <h3 className="text-xl font-bold text-foreground tracking-tight group-hover:text-primary transition-colors mb-2">
            {proj.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {proj.summary || proj.description || proj.tagline}
          </p>
        </div>

        {/* System Image Preview (Safari Mockup) */}
        <div className="overflow-hidden rounded-xl border border-border/50 shadow-xs transition-all duration-300 group-hover:border-border/80 group-hover:shadow-sm">
          <Safari
            url={
              proj.id === "project-1"
                ? "idp.iskolutions.edu.ph"
                : proj.id === "project-2"
                ? "oneportal.iskolutions.edu.ph"
                : proj.id === "project-3"
                ? "lovecee-pos.internal"
                : proj.id === "project-4"
                ? "notion-task.cli"
                : proj.id === "project-5"
                ? "event-tracker.pup.edu.ph"
                : "vehixrentals.app"
            }
            imageSrc={proj.image}
            className="w-full"
          >
            {!proj.image && (
              <div className="flex flex-col items-center justify-center gap-2.5 p-6 text-center h-full w-full bg-gradient-to-br from-muted/30 via-background to-muted/50 select-none">
                <div className="relative flex items-center justify-center">
                  <div className="size-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shadow-xs">
                    <Laptop className="size-5" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 size-5 rounded-md bg-background border border-border/80 flex items-center justify-center text-muted-foreground shadow-xs">
                    <Smartphone className="size-2.5" />
                  </div>
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-xs font-semibold text-foreground">
                    {proj.title} Interface
                  </h4>
                  <p className="text-[11px] text-muted-foreground max-w-[200px] truncate">
                    Multi-device application
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] font-mono bg-muted/60 text-muted-foreground border border-border/50">
                  <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Interactive UI Preview
                </span>
              </div>
            )}
          </Safari>
        </div>

        {/* Tech Stack Badges (cap at 6 + more on phones, full stack on tablet/desktop) */}
        <div className="pt-1 sm:pt-2">
          <div className="text-xs font-mono tracking-wider uppercase text-muted-foreground mb-2">
            Stack & Tooling
          </div>
          <div className="flex flex-wrap gap-1.5">
            {proj.techStack.map((tech, techIndex) => (
              <span
                key={tech}
                className={cn(
                  "items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium bg-muted/50 border border-border/60 text-foreground/80 transition-colors hover:border-primary/40 hover:text-foreground",
                  techIndex >= 6 ? "hidden sm:inline-flex" : "inline-flex"
                )}
              >
                {getTechIcon(tech)}
                <span>{tech}</span>
              </span>
            ))}
            {proj.techStack.length > 6 && (
              <span className="inline-flex sm:hidden items-center px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-muted/40 border border-border/60 text-muted-foreground">
                +{proj.techStack.length - 6} more
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 sm:pt-1 border-t border-border/40 sm:border-t-0">
        <span className="text-xs font-mono text-muted-foreground">
          {proj.year}
        </span>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          {/* Case study trigger */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setActiveModalProject(proj)}
            className="group/btn flex-1 sm:flex-initial justify-center gap-1 text-xs font-medium cursor-pointer transition-all hover:bg-accent hover:text-accent-foreground"
          >
            <span>View detail</span>
            <ArrowUpRight className="size-3.5 opacity-70 group-hover/btn:opacity-100 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-all" />
          </Button>

          {/* Source code */}
          {proj.githubUrl && (
            <a
              href={proj.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "group/btn flex-1 sm:flex-initial justify-center gap-1 text-xs font-medium cursor-pointer transition-all hover:bg-accent hover:text-accent-foreground"
              )}
              aria-label={`View source code for ${proj.title}`}
            >
              <span>Source Code</span>
              <ArrowUpRight className="size-3.5 opacity-70 group-hover/btn:opacity-100 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-all" />
            </a>
          )}

          {/* Live demo */}
          {proj.liveUrl && (
            <a
              href={proj.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "sm" }),
                "flex-1 sm:flex-initial justify-center gap-1 text-xs font-medium cursor-pointer transition-all shadow-xs"
              )}
              aria-label={`View live demo for ${proj.title}`}
            >
              <ExternalLink className="size-3.5" />
              <span>Live</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full flex-1 flex flex-col">
      {/* Split Interactive Hero Showcase Section */}
      <ProjectsHero projects={projects} />

      {/* Complete Project Archive Section */}
      <section id="archive" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 max-w-7xl mx-auto w-full flex-1 flex flex-col">
        {/* Archive Section Header */}
        <BlurFade delay={0.05}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-8">
            <div className="flex flex-col gap-1.5 sm:gap-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase">
                <span>Explore Projects</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
                Browse All Projects
              </h2>
            </div>
          </div>
        </BlurFade>

        {/* Filter Tabs and Search Bar */}
        <BlurFade delay={0.1}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3.5 sm:gap-4 mb-6 sm:mb-8">
            {/* Category Chips */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={cn(
                  "px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-medium rounded-lg border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  selectedCategory === "all"
                    ? "bg-primary text-primary-foreground border-primary shadow-xs"
                    : "bg-background border-border/70 text-muted-foreground hover:text-foreground hover:bg-muted/50"
                )}
              >
                All ({categoryCounts.all})
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory("featured")}
                className={cn(
                  "px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-medium rounded-lg border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  selectedCategory === "featured"
                    ? "bg-primary text-primary-foreground border-primary shadow-xs"
                    : "bg-background border-border/70 text-muted-foreground hover:text-foreground hover:bg-muted/50"
                )}
              >
                Featured ({categoryCounts.featured})
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory("web")}
                className={cn(
                  "px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-medium rounded-lg border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  selectedCategory === "web"
                    ? "bg-primary text-primary-foreground border-primary shadow-xs"
                    : "bg-background border-border/70 text-muted-foreground hover:text-foreground hover:bg-muted/50"
                )}
              >
                Web Platforms ({categoryCounts.web})
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory("tools")}
                className={cn(
                  "px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-medium rounded-lg border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  selectedCategory === "tools"
                    ? "bg-primary text-primary-foreground border-primary shadow-xs"
                    : "bg-background border-border/70 text-muted-foreground hover:text-foreground hover:bg-muted/50"
                )}
              >
                Tools & CLI ({categoryCounts.tools})
              </button>
            </div>

            {/* Real-time Search Box */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title or tech (e.g. React, Go, Docker)..."
                className="w-full h-9 pl-9 pr-8 text-xs bg-background rounded-lg border border-border/70 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>
          </div>
        </BlurFade>

        {/* Projects List: Carousel on Mobile & Tablet (< lg), 2-Column Bento Grid on Desktop (lg+) */}
        {filteredProjects.length === 0 ? (
          <BlurFade delay={0.15}>
            <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-dashed border-border/70 bg-card/40 my-8">
              <Code2 className="size-10 text-muted-foreground/60 mb-3" />
              <h3 className="text-base font-semibold text-foreground mb-1">
                No matching projects found
              </h3>
              <p className="text-xs text-muted-foreground max-w-sm mb-4">
                We couldn&apos;t find any project matching &quot;{searchQuery}&quot;. Try
                searching for another technology or reset the filter.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
              >
                Reset filters
              </Button>
            </div>
          </BlurFade>
        ) : (
          <>
            {/* Mobile & Tablet Carousel (< 1024px) */}
            <div
              className={cn(
                "relative lg:hidden",
                slideCount > 1 ? "px-0 sm:px-12" : "px-0"
              )}
            >
              <Carousel
                setApi={setCarouselApi}
                opts={{
                  align: "start",
                }}
                className="w-full"
              >
                <CarouselContent className="-ml-5 sm:-ml-6 items-stretch">
                  {filteredProjects.map((proj) => (
                    <CarouselItem
                      key={proj.id}
                      className="pl-5 sm:pl-6 basis-full flex"
                    >
                      <div className="py-1 w-full h-full">
                        {renderProjectCard(proj, false)}
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                {slideCount > 1 && (
                  <>
                    <CarouselPrevious className="hidden sm:inline-flex" />
                    <CarouselNext className="hidden sm:inline-flex" />
                  </>
                )}
              </Carousel>

              {/* Indicator dots under the Carousel */}
              {slideCount > 1 && (
                <div className="flex items-center justify-center gap-2 mt-5">
                  {Array.from({ length: slideCount }).map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => carouselApi?.scrollTo(index)}
                      aria-label={`Go to project slide ${index + 1}`}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                        currentSlide === index
                          ? "w-6 bg-primary shadow-xs shadow-primary/30"
                          : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                      )}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Desktop 2-Column Bento Grid (>= 1024px) */}
            <div className="hidden lg:grid lg:grid-cols-2 gap-6">
              {filteredProjects.map((proj, index) => (
                <BlurFade key={proj.id} delay={0.1 + index * 0.04} className="h-full">
                  {renderProjectCard(proj, true)}
                </BlurFade>
              ))}
            </div>
          </>
        )}

        {/* Bottom Navigation Row */}
        <BlurFade delay={0.2}>
          <div className="pt-6 flex items-center justify-between gap-4 text-xs font-mono text-muted-foreground">
            {/* Left: Back to top */}
            <button
              type="button"
              onClick={() => {
                const heroEl = document.getElementById("projects-hero");
                if (heroEl) {
                  heroEl.scrollIntoView({ behavior: "smooth" });
                } else {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors cursor-pointer group"
              aria-label="Scroll back to hero section of projects page"
            >
              <span>Back to top</span>
              <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
            </button>

            {/* Right: Get in touch */}
            <Link
              href="/#contact"
              className="inline-flex items-center gap-1.5 text-primary hover:underline underline-offset-4 transition-colors group"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </BlurFade>
      </section>

      {/* Reusable Case Study Dialog */}
      {selectedModalProject && (
        <ProjectCaseStudyDialog
          project={selectedModalProject}
          open={!!selectedModalProject}
          onOpenChange={(open) => {
            if (!open) {
              setActiveModalProject(null);
              if (urlProject) {
                setClosedModalId(urlProject.id);
              }
            }
          }}
        />
      )}
    </div>
  );
}
