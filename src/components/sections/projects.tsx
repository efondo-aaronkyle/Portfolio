"use client";

import * as React from "react";
import { portfolioData } from "@/data/portfolio";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Safari } from "@/components/magicui/safari";
import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { ProjectCaseStudyDialog } from "@/components/sections/project-case-study-dialog";
import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";
import {
  ArrowUpRight,
  Code2,
  Laptop,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

export function getTechIcon(tech: string) {
  const normalized = tech.toLowerCase();
  if (normalized.includes("reactbits") || normalized.includes("react bits")) {
    return <Icons.reactbits className="size-4 shrink-0" />;
  }
  if (normalized.includes("react")) {
    return <Icons.react className="size-4 shrink-0" />;
  }
  if (normalized.includes("go") || normalized.includes("golang")) {
    return <Icons.go className="size-4 shrink-0" />;
  }
  if (normalized.includes("tailwind")) {
    return <Icons.tailwind className="size-4 shrink-0" />;
  }
  if (normalized.includes("vite")) {
    return <Icons.vite className="size-4 shrink-0" />;
  }
  if (normalized.includes("sqlite")) {
    return <Icons.sqlite className="size-4 shrink-0" />;
  }
  if (normalized.includes("mysql") || normalized.includes("sql")) {
    return <Icons.mysql className="size-4 shrink-0" />;
  }
  if (normalized.includes("redis")) {
    return <Icons.redis className="size-4 shrink-0" />;
  }
  if (normalized.includes("docker")) {
    return <Icons.docker className="size-4 shrink-0" />;
  }
  if (normalized.includes("three")) {
    return <Icons.threejs className="size-4 shrink-0 text-foreground" />;
  }
  if (normalized.includes("aws")) {
    return <Icons.aws className="size-4 shrink-0" />;
  }
  if (normalized.includes("shadcn")) {
    return <Icons.shadcn className="size-4 shrink-0" />;
  }
  if (normalized.includes("webauthn")) {
    return <Icons.webauthn className="size-4 shrink-0" />;
  }
  if (
    normalized.includes("security") ||
    normalized.includes("passkey") ||
    normalized.includes("sso")
  ) {
    return <ShieldCheck className="size-4 shrink-0 text-emerald-500" />;
  }
  if (normalized.includes("flask")) {
    return <Icons.flask className="size-4 shrink-0" />;
  }
  if (normalized.includes("python")) {
    return <Icons.python className="size-4 shrink-0" />;
  }
  if (normalized.includes("typescript")) {
    return <Icons.typeScript className="size-4 shrink-0" />;
  }
  if (normalized.includes("next")) {
    return <Icons.nextjs className="size-4 shrink-0" />;
  }
  if (normalized.includes("node")) {
    return <Icons.nodejs className="size-4 shrink-0" />;
  }
  if (normalized.includes("express")) {
    return <Icons.express className="size-4 shrink-0" />;
  }
  if (normalized.includes("notion")) {
    return <Icons.notion className="size-4 shrink-0" />;
  }
  if (normalized.includes("json")) {
    return <Icons.json className="size-4 shrink-0" />;
  }
  if (normalized.includes("javascript") || normalized === "js") {
    return <Icons.javascript className="size-4 shrink-0" />;
  }
  if (normalized.includes("bootstrap")) {
    return <Icons.bootstrap className="size-4 shrink-0" />;
  }
  if (normalized.includes("github actions") || normalized.includes("actions")) {
    return <Icons.githubActions className="size-4 shrink-0" />;
  }
  if (normalized.includes("gunicorn")) {
    return <Icons.gunicorn className="size-4 shrink-0" />;
  }
  if (normalized.includes("render")) {
    return <Icons.render className="size-4 shrink-0" />;
  }
  if (normalized.includes("scenebuilder") || normalized.includes("scene builder")) {
    return <Icons.sceneBuilder className="size-4 shrink-0" />;
  }
  if (normalized.includes("eclipse")) {
    return <Icons.eclipse className="size-4 shrink-0" />;
  }
  if (normalized.includes("javafx")) {
    return <Icons.javafx className="size-4 shrink-0" />;
  }
  if (normalized.includes("java") && !normalized.includes("javascript")) {
    return <Icons.java className="size-4 shrink-0" />;
  }
  if (normalized.includes("html")) {
    return <Icons.html5 className="size-4 shrink-0" />;
  }
  if (normalized.includes("css")) {
    return <Icons.css3 className="size-4 shrink-0" />;
  }
  if (normalized.includes("vscode") || normalized.includes("vs code")) {
    return <Icons.vscode className="size-4 shrink-0" />;
  }
  if (normalized.includes("postman")) {
    return <Icons.postman className="size-4 shrink-0" />;
  }
  if (normalized.includes("daisyui") || normalized.includes("daisy")) {
    return <Icons.daisyui className="size-4 shrink-0" />;
  }
  if (normalized.includes("git")) {
    return <Icons.git className="size-4 shrink-0" />;
  }
  if (normalized.includes("api") || normalized.includes("rest")) {
    return <Icons.api className="size-4 shrink-0 text-primary" />;
  }
  if (normalized.includes("xampp")) {
    return <Icons.xampp className="size-4 shrink-0" />;
  }
  if (normalized.includes("magic ui") || normalized.includes("magicui")) {
    return <Icons.magicui className="size-4 shrink-0" />;
  }
  if (normalized.includes("reui")) {
    return <Icons.reui className="size-4 shrink-0" />;
  }
  if (normalized.includes("motion") || normalized.includes("framer")) {
    return <Icons.motion className="size-4 shrink-0" />;
  }
  if (normalized.includes("php")) {
    return <Icons.php className="size-4 shrink-0" />;
  }
  if (
    normalized.includes("c++") ||
    normalized.includes("c / c++") ||
    normalized === "c" ||
    normalized === "cpp"
  ) {
    return <Icons.cpp className="size-4 shrink-0" />;
  }
  return <Code2 className="size-4 shrink-0 text-muted-foreground" />;
}

export function ProjectsSection() {
  const { projects } = portfolioData;
  const featuredProjects = projects.filter((project) => project.featured);
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;

    const update = () => {
      setCount(api.scrollSnapList().length);
      setCurrent(api.selectedScrollSnap());
    };

    update();
    api.on("select", update);
    api.on("reInit", update);

    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  return (
    <section id="projects" className="py-14 sm:py-16 lg:py-20 px-4 sm:px-6 max-w-7xl mx-auto w-full">
      {/* Section Header */}
      <BlurFade delay={0.05}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 mb-6">
          <div className="flex flex-col gap-1.5 sm:gap-2 min-w-0 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase">
              <span>Featured Work</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
              Featured project, and what I built.
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              A showcase of my best work. Click any project to view details, or explore All Projects.
            </p>
          </div>

          <div className="shrink-0 self-start sm:self-center">
            <InteractiveHoverButton
              href="/projects"
              text="All Projects"
              className="whitespace-nowrap"
            />
          </div>
        </div>
      </BlurFade>

      {/* Carousel on Mobile & Tablet (< lg), Full 2-Column Bento Grid on Desktop (lg+) */}
      <div className={cn("relative", count > 1 ? "px-0 sm:px-12" : "px-0")}>
        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-5 sm:-ml-6 items-stretch">
            {featuredProjects.map((project, index) => (
              <CarouselItem
                key={project.id}
                className="pl-5 sm:pl-6 basis-full lg:basis-1/2 flex"
              >
                <div className="py-1 w-full h-full">
                  <BlurFade
                    delay={0.1 + index * 0.05}
                    className="h-full"
                  >
                    <div className="h-full group/card relative rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm p-4 sm:p-6 lg:p-7 flex flex-col justify-between gap-5 sm:gap-6 hover:border-border transition-all shadow-xs hover:shadow-md">
              <div className="flex flex-col gap-4">
                {/* Top Meta Row */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {project.status && (
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-mono rounded-full bg-muted text-muted-foreground border border-border/50">
                        <span
                          className={cn(
                            "size-1.5 rounded-full shrink-0",
                            project.status.toLowerCase().includes("complete")
                              ? "bg-emerald-500"
                              : project.status.toLowerCase().includes("develop")
                                ? "bg-blue-500"
                                : "bg-muted-foreground"
                          )}
                        />
                        {project.status}
                      </span>
                    )}
                  </div>

                  {project.focus && (
                    <span className="text-[11px] font-mono text-muted-foreground/80 truncate max-w-[165px] sm:max-w-[220px]">
                      {project.focus}
                    </span>
                  )}
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="text-xl font-bold text-foreground tracking-tight group-hover/card:text-primary transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.summary || project.description}
                  </p>
                </div>

                {/* Safari Browser Mockup Preview */}
                <div className="overflow-hidden rounded-xl border border-border/50 shadow-xs transition-all duration-300 group-hover/card:border-border/80 group-hover/card:shadow-sm">
                  <Safari
                    url={
                      project.id === "project-1"
                        ? "idp.iskolutions.edu.ph"
                        : project.id === "project-2"
                          ? "oneportal.iskolutions.edu.ph"
                          : `${project.title.toLowerCase().replace(/\s+/g, "")}.dev`
                    }
                    imageSrc={project.image}
                    className="w-full"
                  >
                    {!project.image && (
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
                            {project.title} Interface
                          </h4>
                          <p className="text-[11px] text-muted-foreground max-w-[200px] truncate">
                            Multi-device web application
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

                {/* Tech Stack Badges (cap at 6 + more on mobile phones, full list on tablet/desktop) */}
                <div className="pt-1 sm:pt-2">
                  <div className="text-xs font-mono tracking-wider uppercase text-muted-foreground mb-2">
                    Stack & Tooling
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech, techIndex) => (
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
                    {project.techStack.length > 6 && (
                      <span className="inline-flex sm:hidden items-center px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-muted/40 border border-border/60 text-muted-foreground">
                        +{project.techStack.length - 6} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Footer: Timeline & Action Buttons */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 sm:pt-1 border-t border-border/40 sm:border-t-0">
                <span className="text-xs font-mono text-muted-foreground">
                  {project.year}
                </span>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  {/* Case Study Dialog */}
                  <ProjectCaseStudyDialog
                    project={project}
                    trigger={
                      <Button
                        variant="outline"
                        size="sm"
                        className="group/btn flex-1 sm:flex-initial justify-center gap-1 text-xs font-medium cursor-pointer transition-all hover:bg-accent hover:text-accent-foreground"
                      >
                        <span>View detail</span>
                        <ArrowUpRight className="size-3.5 opacity-70 group-hover/btn:opacity-100 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-all" />
                      </Button>
                    }
                  />

                  {/* Code Link on the right side of View detail */}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ variant: "outline", size: "sm" }),
                        "group/btn flex-1 sm:flex-initial justify-center gap-1 text-xs font-medium cursor-pointer transition-all hover:bg-accent hover:text-accent-foreground"
                      )}
                      aria-label={`View source code for ${project.title}`}
                    >
                      <span>Source Code</span>
                      <ArrowUpRight className="size-3.5 opacity-70 group-hover/btn:opacity-100 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-all" />
                    </a>
                  )}

                  {/* Live demo if any */}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ size: "sm" }),
                        "flex-1 sm:flex-initial justify-center gap-1 text-xs font-medium cursor-pointer transition-all shadow-xs"
                      )}
                      aria-label={`View live demo for ${project.title}`}
                    >
                      <ArrowUpRight className="size-3.5" />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>
                    </div>
                  </BlurFade>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          {count > 1 && (
            <>
              <CarouselPrevious className="hidden sm:inline-flex" />
              <CarouselNext className="hidden sm:inline-flex" />
            </>
          )}
        </Carousel>

        {/* Indicator dots under the Carousel (only shown when multiple slides exist) */}
        {count > 1 && (
          <div className="flex items-center justify-center gap-2 mt-5">
            {Array.from({ length: count }).map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => api?.scrollTo(index)}
                aria-label={`Go to project slide ${index + 1}`}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                  current === index
                    ? "w-6 bg-primary shadow-xs shadow-primary/30"
                    : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                )}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
