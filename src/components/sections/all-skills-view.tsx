"use client";

import * as React from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { getTechIcon } from "@/components/sections/projects";
import {
  getTechDescription,
  getProjectsForTech,
} from "@/components/sections/skills";
import { SkillsHero } from "@/components/sections/skills-hero";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Code2,
  Layers,
  Search,
  X,
} from "lucide-react";

type CategoryFilter =
  | "all"
  | "languages"
  | "frontend"
  | "backend"
  | "database"
  | "tools";

export function AllSkillsView() {
  const { techStacks, projects } = portfolioData;
  const [selectedCategory, setSelectedCategory] =
    React.useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = React.useState("");

  // Filter skills based on category and search query
  const filteredSkills = React.useMemo(() => {
    return techStacks.filter((skill) => {
      // Category filter
      if (selectedCategory !== "all" && skill.category !== selectedCategory) {
        return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = skill.name.toLowerCase().includes(query);
        const matchesCategory = skill.category.toLowerCase().includes(query);
        const matchesLevel = skill.level.toLowerCase().includes(query);
        const description = getTechDescription(skill.name).toLowerCase();
        const matchesDesc = description.includes(query);
        return matchesName || matchesCategory || matchesLevel || matchesDesc;
      }

      return true;
    });
  }, [techStacks, selectedCategory, searchQuery]);

  // Counts for each category tab
  const categoryCounts = React.useMemo(() => {
    return {
      all: techStacks.length,
      languages: techStacks.filter((s) => s.category === "languages").length,
      frontend: techStacks.filter((s) => s.category === "frontend").length,
      backend: techStacks.filter((s) => s.category === "backend").length,
      database: techStacks.filter((s) => s.category === "database").length,
      tools: techStacks.filter((s) => s.category === "tools").length,
    };
  }, [techStacks]);

  return (
    <div className="w-full flex-1 flex flex-col">
      {/* Top Split Interactive Hero Showcase Section */}
      <SkillsHero />

      {/* Complete Technical Inventory Section */}
      <section
        id="skills-inventory"
        className="py-12 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto w-full flex-1 flex flex-col scroll-mt-20"
      >
        {/* Section Header */}
        <BlurFade delay={0.05}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="flex flex-col gap-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase">
                <span>Explore Skills</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                Browse All Skills
              </h2>
            </div>
          </div>
        </BlurFade>

        {/* Filter Tabs and Search Bar */}
        <BlurFade delay={0.1}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          {/* Category Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: "All" },
                { id: "languages", label: "Languages" },
                { id: "frontend", label: "Frontend" },
                { id: "backend", label: "Backend" },
                { id: "database", label: "Database" },
                { id: "tools", label: "Tools & DevOps" },
              ] as const
            ).map((tab) => {
              const isSelected = selectedCategory === tab.id;
              const count = categoryCounts[tab.id];

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCategory(tab.id)}
                  className={cn(
                    "px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-all cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isSelected
                      ? "bg-primary text-primary-foreground border-primary shadow-xs font-semibold"
                      : "bg-background border-border/70 text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  )}
                >
                  {tab.label} ({count})
                </button>
              );
            })}
          </div>

          {/* Real-time Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search technologies, tools, or notes..."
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

      {/* Skills Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredSkills.length === 0 ? (
          <BlurFade delay={0.2} className="col-span-full">
            <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-dashed border-border/70 bg-card/40 my-8">
              <Layers className="size-10 text-muted-foreground/60 mb-3" />
              <h3 className="text-base font-semibold text-foreground mb-1">
                No matching technologies found
              </h3>
              <p className="text-xs text-muted-foreground max-w-sm mb-4">
                We couldn&apos;t find any tool matching &quot;{searchQuery}&quot;. Try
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
          filteredSkills.map((skill, index) => {
            const matchedProjects = getProjectsForTech(skill.name, projects);
            const count = matchedProjects.length;
            const description = getTechDescription(skill.name);

            return (
              <BlurFade key={skill.name} delay={0.1 + (index % 12) * 0.03}>
                <div className="h-full rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm p-5 hover:border-border transition-all shadow-xs hover:shadow-md flex flex-col justify-between gap-4 group">
                  <div className="flex flex-col gap-3.5">
                    {/* Top Identity Row */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="size-10 rounded-xl bg-muted/70 border border-border/50 group-hover:border-primary/40 flex items-center justify-center text-foreground transition-all shrink-0 group-hover:scale-105">
                          {getTechIcon(skill.name)}
                        </div>

                        <div className="min-w-0">
                          <h3 className="text-sm sm:text-base font-bold text-foreground tracking-tight group-hover:text-primary transition-colors truncate">
                            {skill.name}
                          </h3>
                          <span className="text-[11px] font-mono text-muted-foreground capitalize">
                            {skill.category}
                          </span>
                        </div>
                      </div>

                      {/* Proficiency Badge */}
                      <span
                        className={cn(
                          "text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border shrink-0 font-medium",
                          skill.level === "Advanced"
                            ? "bg-primary/10 text-primary border-primary/20 font-semibold"
                            : skill.level === "Proficient"
                            ? "bg-blue-500/10 text-blue-500 border-blue-500/20"
                            : "bg-muted text-muted-foreground border-border/50"
                        )}
                      >
                        {skill.level}
                      </span>
                    </div>

                    {/* Developer Description Note */}
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {description}
                    </p>
                  </div>

                  {/* Used in Projects Section */}
                  {skill.category !== "tools" && count > 0 ? (
                    <div className="pt-3 border-t border-border/40 flex flex-col gap-2">
                      <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
                        <span>Used In Projects</span>
                        <span className="text-primary font-bold bg-primary/10 px-1.5 py-0.2 rounded border border-primary/20">
                          {count < 10 ? `0${count}` : count}
                        </span>
                      </div>

                      <div className="space-y-1">
                        {matchedProjects.map((proj) => (
                          <Link
                            key={proj.id}
                            href={`/projects?id=${proj.id}#${proj.id}`}
                            className="group/proj flex items-center justify-between py-1 text-xs font-medium text-foreground hover:text-primary transition-colors truncate"
                          >
                            <span className="truncate">{proj.title}</span>
                            <ArrowUpRight className="size-3 text-primary/70 group-hover/proj:text-primary group-hover/proj:translate-x-0.5 group-hover/proj:-translate-y-0.5 transition-all shrink-0" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="pt-3 border-t border-border/40 flex items-center gap-2 text-[11px] text-muted-foreground/80 py-1">
                      <Code2 className="size-3.5 text-muted-foreground shrink-0" />
                      <span className="truncate">
                        Integrated across repos & development workflows
                      </span>
                    </div>
                  )}
                </div>
              </BlurFade>
            );
          })
        )}
      </div>

      {/* Bottom Navigation Row */}
      <BlurFade delay={0.25}>
        <div className="mt-14 pt-4 border-t border-border/40 flex items-center justify-between gap-4 text-xs font-mono text-muted-foreground">
          {/* Back to top */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors cursor-pointer group"
            aria-label="Scroll back to top of skills directory"
          >
            <span>Back to top</span>
            <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>

          {/* Explore Projects Archive */}
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-primary hover:underline underline-offset-4 transition-colors group"
          >
            <span>Explore Projects Archive</span>
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </BlurFade>
      </section>
    </div>
  );
}
