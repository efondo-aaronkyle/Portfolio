"use client";

import * as React from "react";
import { portfolioData } from "@/data/portfolio";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Marquee } from "@/components/magicui/marquee";
import { Code2 } from "lucide-react";

export function SkillsSection() {
  const { techStacks } = portfolioData;

  // Split all technologies for the dual-track infinite marquee
  const firstRow = techStacks.slice(0, Math.ceil(techStacks.length / 2));
  const secondRow = techStacks.slice(Math.ceil(techStacks.length / 2));

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 max-w-5xl mx-auto w-full">
      {/* Section Header */}
      <BlurFade delay={0.05}>
        <div className="flex flex-col gap-2 mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase">
            <span>Tech Stacks & Tooling</span>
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
        <div className="relative w-full overflow-hidden rounded-2xl border border-border/50 bg-card/40 backdrop-blur-sm p-4">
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
    </section>
  );
}
