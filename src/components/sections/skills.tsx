"use client";

import * as React from "react";
import { portfolioData, TechCategory, TechItem } from "@/data/portfolio";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Marquee } from "@/components/magicui/marquee";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";

export function SkillsSection() {
  const { techStacks } = portfolioData;
  const [activeCategory, setActiveCategory] = React.useState<string>("all");

  const categories: { key: string; label: string; icon: React.ElementType }[] = [
    { key: "all", label: "All Skills", icon: Layers },
    { key: "languages", label: "Languages", icon: Terminal },
    { key: "frontend", label: "Frontend", icon: Globe },
    { key: "backend", label: "Backend", icon: Cpu },
    { key: "database", label: "Database", icon: Database },
    { key: "tools", label: "Tools & DevOps", icon: Wrench },
  ];

  const filteredSkills =
    activeCategory === "all"
      ? techStacks
      : techStacks.filter((item) => item.category === activeCategory);

  // Split popular tech items for the dual marquee
  const popularSkills = techStacks.filter((item) => item.popular);
  const firstRow = popularSkills.slice(0, Math.ceil(popularSkills.length / 2));
  const secondRow = popularSkills.slice(Math.ceil(popularSkills.length / 2));

  const getLevelBadgeClass = (level: TechItem["level"]) => {
    switch (level) {
      case "Advanced":
        return "bg-primary/10 text-primary border-primary/25";
      case "Proficient":
        return "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/25";
      case "Familiar":
        return "bg-muted text-muted-foreground border-border/40";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 max-w-5xl mx-auto w-full">
      {/* Section Header */}
      <BlurFade delay={0.05}>
        <div className="flex flex-col gap-2 mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase">
            <span>02 // Tech Stacks & Tooling</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Technologies I use to build production systems.
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl">
            A battle-tested stack prioritizing developer experience, accessibility, and high runtime performance.
          </p>
        </div>
      </BlurFade>

      {/* Infinite Scrolling Marquee Banner */}
      <BlurFade delay={0.1}>
        <div className="relative w-full overflow-hidden rounded-2xl border border-border/50 bg-card/40 backdrop-blur-sm p-4 mb-12">
          {/* Edge gradient mask */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />

          {/* Row 1 */}
          <Marquee pauseOnHover className="[--duration:28s]">
            {firstRow.map((skill) => (
              <div
                key={skill.name}
                className="flex items-center gap-2.5 px-4 py-2 rounded-xl border border-border/50 bg-background/60 shadow-xs hover:border-border transition-all"
              >
                <Code2 className="size-4 text-primary shrink-0" />
                <span className="text-sm font-medium text-foreground whitespace-nowrap">
                  {skill.name}
                </span>
                <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                  {skill.level}
                </span>
              </div>
            ))}
          </Marquee>

          {/* Row 2 (Reverse) */}
          <Marquee reverse pauseOnHover className="[--duration:32s] mt-2">
            {secondRow.map((skill) => (
              <div
                key={skill.name}
                className="flex items-center gap-2.5 px-4 py-2 rounded-xl border border-border/50 bg-background/60 shadow-xs hover:border-border transition-all"
              >
                <Code2 className="size-4 text-primary shrink-0" />
                <span className="text-sm font-medium text-foreground whitespace-nowrap">
                  {skill.name}
                </span>
                <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                  {skill.level}
                </span>
              </div>
            ))}
          </Marquee>
        </div>
      </BlurFade>

      {/* Category Filter Pills */}
      <BlurFade delay={0.15}>
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.key;
            return (
              <Button
                key={cat.key}
                variant={isActive ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(cat.key)}
                className={cn(
                  "gap-2 text-xs font-medium cursor-pointer transition-all",
                  !isActive && "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="size-3.5" />
                <span>{cat.label}</span>
                {cat.key !== "all" && (
                  <span className="ml-0.5 opacity-60 text-[10px] font-mono">
                    ({techStacks.filter((s) => s.category === cat.key).length})
                  </span>
                )}
              </Button>
            );
          })}
        </div>
      </BlurFade>

      {/* Detailed Skill Matrix Grid */}
      <BlurFade delay={0.2}>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="p-4 rounded-xl border border-border/50 bg-card/60 hover:bg-card hover:border-border transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="size-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Code2 className="size-4" />
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-sm text-foreground">
                    {skill.name}
                  </span>
                  <span className="text-xs text-muted-foreground capitalize font-mono text-[11px]">
                    {skill.category}
                  </span>
                </div>
              </div>

              <span
                className={cn(
                  "text-[10px] font-mono font-medium px-2 py-0.5 rounded-full border",
                  getLevelBadgeClass(skill.level)
                )}
              >
                {skill.level}
              </span>
            </div>
          ))}
        </div>
      </BlurFade>
    </section>
  );
}
