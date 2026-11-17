"use client";

import * as React from "react";
import { portfolioData, Project } from "@/data/portfolio";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  FolderGit2,
  Layers,
  Sparkles,
} from "lucide-react";

export function ProjectsSection() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(null);

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 max-w-5xl mx-auto w-full">
      {/* Section Header */}
      <BlurFade delay={0.05}>
        <div className="flex flex-col gap-2 mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase">
            <span>03 // Featured Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Selected projects demonstrating full-stack craftsmanship.
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl">
            Each system is architected from scratch with strict type safety, modular component hierarchies, and high runtime performance.
          </p>
        </div>
      </BlurFade>

      {/* Projects Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, index) => {
          const isPrimary = index === 0;

          return (
            <BlurFade
              key={project.id}
              delay={0.1 + index * 0.05}
              className={cn(isPrimary && "md:col-span-2")}
            >
              <div className="group relative rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm p-6 sm:p-8 flex flex-col justify-between hover:border-border transition-all shadow-xs hover:shadow-md">
                {/* Header row */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-muted-foreground">
                        {project.year}
                      </span>
                      {project.featured && (
                        <Badge
                          variant="secondary"
                          className="text-[10px] font-mono gap-1 py-0.5 px-2 bg-primary/10 text-primary border-primary/20"
                        >
                          <Sparkles className="size-3" />
                          <span>Featured</span>
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} on GitHub`}
                          className={cn(
                            buttonVariants({ variant: "ghost", size: "icon" }),
                            "size-8 rounded-full text-muted-foreground hover:text-foreground"
                          )}
                        >
                          <Icons.gitHub className="size-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View live demo for ${project.title}`}
                          className={cn(
                            buttonVariants({ variant: "ghost", size: "icon" }),
                            "size-8 rounded-full text-muted-foreground hover:text-foreground"
                          )}
                        >
                          <ArrowUpRight className="size-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm font-medium text-muted-foreground mt-1 mb-4">
                    {project.tagline}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Highlights Bullet List (Shown on primary card or desktop) */}
                  {project.highlights && project.highlights.length > 0 && (
                    <div className="mb-6 space-y-2 rounded-xl bg-muted/30 border border-border/40 p-4">
                      <span className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground block mb-1">
                        Key Architectural Highlights
                      </span>
                      {project.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-muted-foreground">
                          <CheckCircle2 className="size-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer: Tech Badges & Details Modal Trigger */}
                <div className="pt-4 border-t border-border/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-muted/60 text-muted-foreground border border-border/40"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Case Study Dialog */}
                  <Dialog>
                    <DialogTrigger
                      render={
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-1.5 text-xs font-medium cursor-pointer shrink-0 self-start sm:self-auto"
                        />
                      }
                    >
                      <FolderGit2 className="size-3.5" />
                      <span>Case Details</span>
                    </DialogTrigger>

                    <DialogContent className="sm:max-w-lg">
                      <DialogHeader>
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className="text-[10px] font-mono">
                            {project.year}
                          </Badge>
                          {project.featured && (
                            <Badge className="text-[10px] font-mono bg-primary/10 text-primary border-primary/25">
                              Featured Showcase
                            </Badge>
                          )}
                        </div>
                        <DialogTitle className="text-xl font-bold">
                          {project.title}
                        </DialogTitle>
                        <DialogDescription className="text-sm">
                          {project.tagline}
                        </DialogDescription>
                      </DialogHeader>

                      <div className="flex flex-col gap-4 py-2">
                        <div className="flex flex-col gap-1.5">
                          <span className="text-xs font-mono font-semibold uppercase text-muted-foreground">
                            Overview
                          </span>
                          <p className="text-sm text-foreground/90 leading-relaxed">
                            {project.description}
                          </p>
                        </div>

                        <div className="flex flex-col gap-2">
                          <span className="text-xs font-mono font-semibold uppercase text-muted-foreground">
                            Engineering Highlights
                          </span>
                          <ul className="space-y-1.5">
                            {project.highlights.map((h, i) => (
                              <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                                <CheckCircle2 className="size-3.5 text-emerald-500 shrink-0 mt-0.5" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <span className="text-xs font-mono font-semibold uppercase text-muted-foreground">
                            Technologies Deployed
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {project.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-0.5 rounded text-xs font-mono bg-muted text-foreground border border-border/50"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="pt-4 border-t border-border/40 flex items-center justify-end gap-2">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-1.5 text-xs")}
                            >
                              <Icons.gitHub className="size-3.5" />
                              <span>Source Code</span>
                            </a>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={cn(buttonVariants({ size: "sm" }), "gap-1.5 text-xs")}
                            >
                              <ExternalLink className="size-3.5" />
                              <span>Live Preview</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </BlurFade>
          );
        })}
      </div>
    </section>
  );
}
