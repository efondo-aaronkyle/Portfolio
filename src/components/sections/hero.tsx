"use client";

import * as React from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { portfolioData } from "@/data/portfolio";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Particles } from "@/components/magicui/particles";
import { buttonVariants } from "@/components/ui/button";
import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Download,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";

export function HeroSection() {
  const { personalInfo } = portfolioData;
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const particleColor = mounted && resolvedTheme === "dark" ? "#ffffff" : "#18181b";

  const githubUrl = personalInfo.socials.find((s) => s.icon === "github")?.url;
  const linkedinUrl = personalInfo.socials.find((s) => s.icon === "linkedin")?.url;

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-center items-center overflow-hidden px-4 sm:px-6 pt-12 pb-24"
    >
      {/* Background Particles Canvas */}
      <Particles
        className="absolute inset-0 -z-10"
        quantity={60}
        ease={80}
        color={particleColor}
        refresh={mounted}
      />

      <div className="w-full max-w-4xl mx-auto flex flex-col items-center text-center gap-8">
        {/* Availability Badge */}
        <BlurFade delay={0.05}>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 backdrop-blur-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <span>{personalInfo.availability.label}</span>
          </div>
        </BlurFade>

        {/* Main Title & Role */}
        <BlurFade delay={0.12}>
          <div className="flex flex-col items-center gap-3">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono text-muted-foreground uppercase tracking-widest">
              <MapPin className="size-3.5 text-primary" />
              <span>{personalInfo.location}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-foreground max-w-3xl leading-[1.1]">
              Hi, I&apos;m{" "}
              <span className="underline decoration-border/80 decoration-wavy underline-offset-8">
                {personalInfo.name}
              </span>
            </h1>

            <p className="text-xl sm:text-2xl font-medium text-muted-foreground mt-2 max-w-2xl">
              {personalInfo.role}
            </p>
          </div>
        </BlurFade>

        {/* Short Bio / Value Proposition */}
        <BlurFade delay={0.18}>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            {personalInfo.shortBio}
          </p>
        </BlurFade>

        {/* Call to Actions */}
        <BlurFade delay={0.24}>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="#projects"
              className={cn(
                buttonVariants({ size: "lg" }),
                "gap-2 font-medium px-6 shadow-sm hover:shadow transition-all"
              )}
            >
              <span>Explore Projects</span>
              <ArrowUpRight className="size-4" />
            </Link>

            <Link
              href="#contact"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "gap-2 font-medium px-6 hover:bg-accent transition-all"
              )}
            >
              <Mail className="size-4" />
              <span>Get in Touch</span>
            </Link>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "ghost", size: "lg" }),
                "gap-2 font-medium px-4 text-muted-foreground hover:text-foreground"
              )}
            >
              <Download className="size-4" />
              <span>Resume</span>
            </a>
          </div>
        </BlurFade>

        {/* Social Proof & Quick Tech Stack Pill Matrix */}
        <BlurFade delay={0.3}>
          <div className="pt-8 flex flex-col items-center gap-3">
            <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              Core Tech Stack Focus
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2 max-w-lg">
              {["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-muted/60 text-muted-foreground border border-border/50 transition-colors hover:text-foreground hover:border-border"
                  >
                    <Code2 className="size-3 text-primary" />
                    {tech}
                  </span>
                )
              )}
            </div>
          </div>
        </BlurFade>

        {/* Scroll Indicator */}
        <BlurFade delay={0.36}>
          <div className="pt-12">
            <Link
              href="#about"
              className="group flex flex-col items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Scroll to about section"
            >
              <span className="font-mono text-[11px] tracking-wider uppercase">Scroll</span>
              <ArrowDown className="size-4 animate-bounce" />
            </Link>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
