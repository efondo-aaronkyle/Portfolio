import { portfolioData } from "@/data/portfolio";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, CheckCircle2, Code2, Sparkles } from "lucide-react";

export default function Home() {
  const { personalInfo, techStacks, projects, certifications } = portfolioData;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Top Header / Nav preview */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-semibold tracking-tight text-base sm:text-lg">
              {personalInfo.name}
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-mono border border-primary/20 hidden sm:inline-block">
              {personalInfo.role.split("&")[0].trim()}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Hero Preview */}
      <main className="flex-1 max-w-5xl mx-auto px-6 py-16 sm:py-24 flex flex-col gap-12 w-full">
        {/* Availability pill */}
        <div className="inline-flex items-center gap-2 self-start rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
          <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
          {personalInfo.availability.label}
        </div>

        {/* Headline */}
        <div className="flex flex-col gap-4 max-w-3xl">
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.1]">
            Building scalable, accessible, and high-impact web products.
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
            {personalInfo.shortBio}
          </p>
        </div>

        {/* Quick actions */}
        <div className="flex flex-wrap items-center gap-3">
          <Button size="lg" className="gap-2 cursor-pointer">
            Explore Work
            <ArrowUpRight className="size-4" />
          </Button>
          <Button variant="outline" size="lg" className="cursor-pointer">
            Get In Touch
          </Button>
        </div>

        {/* Data Layer Status Summary (Phase 1 Checklist) */}
        <div className="mt-8 rounded-2xl border border-border/60 bg-card p-6 sm:p-8 flex flex-col gap-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-semibold text-primary">
            <Sparkles className="size-4" />
            <span>Phase 1 Architecture Complete</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-border/40 bg-muted/30 p-4">
              <span className="text-xs text-muted-foreground uppercase font-mono tracking-wider">
                Tech Stacks
              </span>
              <p className="text-2xl font-bold mt-1">{techStacks.length} Items</p>
              <p className="text-xs text-muted-foreground mt-1">
                Languages, Frontend, Backend & Tools
              </p>
            </div>

            <div className="rounded-xl border border-border/40 bg-muted/30 p-4">
              <span className="text-xs text-muted-foreground uppercase font-mono tracking-wider">
                Featured Projects
              </span>
              <p className="text-2xl font-bold mt-1">{projects.length} Showcases</p>
              <p className="text-xs text-muted-foreground mt-1">
                Typed with metrics, highlights & links
              </p>
            </div>

            <div className="rounded-xl border border-border/40 bg-muted/30 p-4">
              <span className="text-xs text-muted-foreground uppercase font-mono tracking-wider">
                Certifications
              </span>
              <p className="text-2xl font-bold mt-1">{certifications.length} Credentials</p>
              <p className="text-xs text-muted-foreground mt-1">
                Meta, AWS & freeCodeCamp
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2 border-t border-border/40">
            <CheckCircle2 className="size-4 text-emerald-500" />
            <span>
              All content is driven by{" "}
              <code className="text-foreground font-mono bg-muted px-1.5 py-0.5 rounded">
                src/data/portfolio.ts
              </code>{" "}
              with dark/light theme persistence.
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
