"use client";

import * as React from "react";
import { type Project } from "@/data/portfolio";
import { getTechIcon } from "@/components/sections/projects";
import { Safari } from "@/components/magicui/safari";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { ArrowUpRight, ExternalLink, Laptop, Smartphone } from "lucide-react";

interface ProjectCaseStudyDialogProps {
  project: Project;
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

function getSafariUrl(project: Project): string {
  switch (project.id) {
    case "project-1":
      return "idp.iskolutions.edu.ph";
    case "project-2":
      return "oneportal.iskolutions.edu.ph";
    case "project-3":
      return "lovecee-pos.internal";
    case "project-4":
      return "notion-task.cli";
    case "project-5":
      return "event-tracker.pup.edu.ph";
    case "project-6":
      return "vehixrentals.app";
    default:
      return `${project.title.toLowerCase().replace(/\s+/g, "")}.dev`;
  }
}

export function ProjectCaseStudyDialog({
  project,
  trigger,
  open,
  onOpenChange,
}: ProjectCaseStudyDialogProps) {
  const safariUrl = React.useMemo(() => getSafariUrl(project), [project]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger render={trigger as React.ReactElement} />}
      <DialogContent className="flex max-h-[calc(100vh-2rem)] sm:max-h-[calc(100vh-3rem)] w-full max-w-[calc(100vw-2rem)] sm:max-w-[calc(100vw-3rem)] md:max-w-5xl lg:max-w-6xl flex-col overflow-hidden p-0 border border-border/80 bg-background/95 backdrop-blur-md shadow-2xl">
        {/* Sticky Header */}
        <DialogHeader className="bg-background/95 backdrop-blur-sm sticky top-0 z-10 border-b border-border/60 px-6 py-4 flex items-center justify-center w-full">
          <div className="flex flex-col items-center justify-center text-center">
            <DialogTitle className="text-xl sm:text-2xl font-bold tracking-tight text-center">
              {project.title}
            </DialogTitle>
            <DialogDescription className="sr-only">
              Architectural case study, engineering highlights, and technology stack for {project.title}
            </DialogDescription>
          </div>
        </DialogHeader>

        {/* Scrollable 2-Column Body */}
        <div className="me-0.5 flex-1 [scrollbar-width:thin] [scrollbar-color:rgb(120_120_120/0.4)_transparent] overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Device Mockup Showcase */}
            <div className="lg:col-span-5 xl:col-span-6 flex flex-col gap-4">
              <div className="overflow-hidden rounded-2xl border border-border/80 shadow-sm">
                <Safari
                  url={safariUrl}
                  imageSrc={project.image}
                  className="w-full"
                >
                  {!project.image && (
                    <div className="flex flex-col items-center justify-center gap-3 p-6 text-center h-full w-full bg-gradient-to-br from-muted/30 via-background to-muted/50 select-none">
                      <div className="relative flex items-center justify-center">
                        <div className="size-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shadow-xs">
                          <Laptop className="size-8" />
                        </div>
                        <div className="absolute -bottom-1 -right-1 size-8 rounded-xl bg-background border border-border/80 flex items-center justify-center text-muted-foreground shadow-md">
                          <Smartphone className="size-4" />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-sm font-semibold text-foreground">
                          {project.title} Interface
                        </h4>
                        <p className="text-xs text-muted-foreground max-w-[240px]">
                          Multi-device application optimized for desktop & mobile
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono bg-muted/60 text-muted-foreground border border-border/50">
                        <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Interactive UI Preview
                      </span>
                    </div>
                  )}
                </Safari>
              </div>

              {/* Quick Project Metadata Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-border/50 bg-muted/20 p-3 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-muted-foreground block">
                    My Role
                  </span>
                  <span className="font-medium text-foreground block">
                    {project.role || "Developer"}
                  </span>
                </div>

                <div className="rounded-xl border border-border/50 bg-muted/20 p-3 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-muted-foreground block">
                    Organization
                  </span>
                  <span className="font-medium text-foreground truncate block">
                    {project.organization || "Personal Project"}
                  </span>
                </div>

                {project.status && (
                  <div className="rounded-xl border border-border/50 bg-muted/20 p-3 space-y-1">
                    <span className="text-[10px] font-mono uppercase text-muted-foreground block">
                      Status
                    </span>
                    <span className="font-medium text-foreground flex items-center gap-1.5">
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
                  </div>
                )}

                <div className="rounded-xl border border-border/50 bg-muted/20 p-3 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-muted-foreground block">
                    Timeline
                  </span>
                  <span className="font-medium text-foreground block">
                    {project.year}
                  </span>
                </div>

                {project.focus && (
                  <div className="col-span-2 rounded-xl border border-border/50 bg-muted/20 p-3 space-y-1">
                    <span className="text-[10px] font-mono uppercase text-muted-foreground block">
                      Focus
                    </span>
                    <span className="font-medium text-foreground block">
                      {project.focus}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Case Details & Technology Stack */}
            <div className="lg:col-span-7 xl:col-span-6 flex flex-col gap-6 text-left">
              {/* About The Project */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground">
                  About The Project
                </span>
                <p className="text-sm text-foreground/90 leading-relaxed text-justify">
                  {project.description}
                </p>
              </div>

              {/* My Contribution */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground">
                  My Contribution
                </span>
                <p className="text-sm text-foreground/90 leading-relaxed text-justify">
                  {project.contribution || project.description}
                </p>
              </div>

              {/* Technology Stack with Authentic Icons */}
              <div className="flex flex-col gap-2.5">
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground">
                  Technology Stack
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {project.techStack.map((tech) => (
                    <div
                      key={tech}
                      className="flex items-center gap-2 rounded-lg border border-border/50 bg-card/60 px-2.5 py-2 text-xs text-foreground/90 hover:border-border hover:bg-muted/40 transition-colors shadow-2xs"
                    >
                      {getTechIcon(tech)}
                      <span className="font-medium truncate">{tech}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Footer */}
        <DialogFooter className="bg-background/95 backdrop-blur-sm sticky bottom-0 z-10 border-t border-border/60 px-6 py-3.5 m-0 flex flex-row items-center justify-between sm:justify-between gap-3 w-full">
          <div className="flex items-center gap-2 mr-auto">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "group/btn gap-1 text-xs font-medium cursor-pointer transition-all hover:bg-accent hover:text-accent-foreground"
                )}
                aria-label={`View source code for ${project.title}`}
              >
                <span>Source Code</span>
                <ArrowUpRight className="size-3.5 opacity-70 group-hover/btn:opacity-100 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-all" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "gap-1 text-xs font-medium cursor-pointer transition-all hover:bg-accent hover:text-accent-foreground"
                )}
              >
                <ExternalLink className="size-3.5" />
                <span>Live Preview</span>
              </a>
            )}
          </div>
          <DialogClose
            render={
              <Button
                variant="outline"
                size="sm"
                className="text-xs font-medium cursor-pointer transition-all hover:bg-accent hover:text-accent-foreground ml-auto"
              />
            }
          >
            Close
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
