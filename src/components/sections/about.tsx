"use client";

import * as React from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  Globe2,
  GraduationCap,
  Layers,
  MapPin,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";

export function AboutSection() {
  const { personalInfo, experiences } = portfolioData;

  const corePrinciples = [
    {
      title: "Clean Architecture",
      desc: "Strict TypeScript, modular components, and Object-Oriented principles.",
      icon: Terminal,
    },
    {
      title: "Anti-Slop Craft & UI",
      desc: "Calibrated spacing, intentional typography, and micro-interactions.",
      icon: Sparkles,
    },
    {
      title: "Accessibility (a11y)",
      desc: "Keyboard navigation, proper ARIA landmarks, and WCAG AA contrast.",
      icon: CheckCircle2,
    },
    {
      title: "Full-Stack Agility",
      desc: "React/Next.js frontends paired with Node.js, Python, or Java backends.",
      icon: Zap,
    },
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 max-w-5xl mx-auto w-full">
      {/* Section Header */}
      <BlurFade delay={0.05}>
        <div className="flex flex-col gap-2 mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase">
            <span>01 // About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Crafting software with discipline, empathy, and visual polish.
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl">
            A look into who I am, how I approach engineering problems, and what drives my work.
          </p>
        </div>
      </BlurFade>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {/* Main Bio Card (Spans 2 columns on desktop) */}
        <BlurFade delay={0.1} className="md:col-span-2">
          <Card className="h-full border-border/60 bg-card/60 backdrop-blur-sm hover:border-border transition-all flex flex-col justify-between">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="font-mono text-xs gap-1.5 py-1">
                  <Terminal className="size-3 text-primary" />
                  <span>The Story</span>
                </Badge>
                <span className="text-xs font-mono text-muted-foreground">
                  {personalInfo.preferredName} @ PUP IT
                </span>
              </div>
              <CardTitle className="text-xl sm:text-2xl font-bold mt-2">
                Engineering with clean architectures and human-centric design.
              </CardTitle>
            </CardHeader>

            <CardContent className="flex flex-col gap-4 text-sm text-muted-foreground leading-relaxed">
              {personalInfo.fullBio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}

              <div className="pt-4 flex flex-wrap items-center gap-3 border-t border-border/40">
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ size: "sm" }), "gap-2 text-xs font-medium")}
                >
                  <Download className="size-3.5" />
                  <span>Download CV (PDF)</span>
                </a>

                <Link
                  href="#contact"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "gap-2 text-xs font-medium"
                  )}
                >
                  <span>Discuss an Opportunity</span>
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </CardContent>
          </Card>
        </BlurFade>

        {/* Quick Details & Education Card */}
        <BlurFade delay={0.16}>
          <Card className="h-full border-border/60 bg-card/60 backdrop-blur-sm hover:border-border transition-all flex flex-col justify-between">
            <CardHeader className="pb-3">
              <Badge variant="outline" className="font-mono text-xs gap-1.5 py-1 self-start">
                <Globe2 className="size-3 text-emerald-500" />
                <span>Quick Snapshot</span>
              </Badge>
              <CardTitle className="text-lg font-bold mt-2">Education & Status</CardTitle>
            </CardHeader>

            <CardContent className="flex flex-col gap-4 text-sm">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                  <GraduationCap className="size-4" />
                </div>
                <div>
                  <span className="text-xs font-medium text-muted-foreground">Education</span>
                  <p className="font-semibold text-foreground text-xs leading-snug">
                    {personalInfo.education.degree}
                  </p>
                  <p className="text-[11px] text-muted-foreground font-mono mt-0.5">
                    {personalInfo.education.institution} • {personalInfo.education.period}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                  <MapPin className="size-4" />
                </div>
                <div>
                  <span className="text-xs font-medium text-muted-foreground">Based in</span>
                  <p className="font-semibold text-foreground text-xs">{personalInfo.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500 shrink-0">
                  <span className="relative flex size-2 mt-1">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                  </span>
                </div>
                <div>
                  <span className="text-xs font-medium text-muted-foreground">Availability</span>
                  <p className="font-semibold text-foreground text-xs leading-snug">
                    {personalInfo.availability.description}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                  <Layers className="size-4" />
                </div>
                <div>
                  <span className="text-xs font-medium text-muted-foreground">Primary Focus</span>
                  <p className="font-semibold text-foreground text-xs">
                    React & Next.js Ecosystem • Full-Stack Web
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </BlurFade>

        {/* Core Principles Grid (Spans full width or 3 columns) */}
        <BlurFade delay={0.22} className="md:col-span-3">
          <div className="rounded-2xl border border-border/60 bg-muted/20 p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="size-4 text-primary" />
              <h3 className="font-semibold text-base text-foreground tracking-tight">
                Core Engineering Philosophy
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {corePrinciples.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-4 rounded-xl border border-border/40 bg-card/50 flex flex-col gap-2 hover:border-border transition-colors"
                  >
                    <div className="size-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                      <Icon className="size-4" />
                    </div>
                    <span className="font-semibold text-sm text-foreground">{item.title}</span>
                    <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
