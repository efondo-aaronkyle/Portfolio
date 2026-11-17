import { portfolioData } from "@/data/portfolio";
import { Navbar } from "@/components/navbar";
import { DockNav } from "@/components/dock-nav";
import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { SkillsSection } from "@/components/sections/skills";
import { ProjectsSection } from "@/components/sections/projects";
import { Award, Mail, Sparkles } from "lucide-react";

export default function Home() {
  const { personalInfo } = portfolioData;

  return (
    <div className="relative min-h-screen bg-background text-foreground flex flex-col selection:bg-primary/20 selection:text-primary">
      {/* Top Navbar */}
      <Navbar />

      <main className="flex-1 flex flex-col">
        {/* Phase 2: Hero Section */}
        <HeroSection />

        {/* Phase 3: About Me Section */}
        <AboutSection />

        {/* Phase 3: Tech Stacks Showcase */}
        <SkillsSection />

        {/* Phase 4: Featured Projects Showcase */}
        <ProjectsSection />

        {/* Upcoming Phase 5 & 6 Preview Card */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 w-full">
          <div className="rounded-2xl border border-border/60 bg-card p-6 sm:p-8 flex flex-col gap-6 shadow-sm">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                <Sparkles className="size-4" />
                <span>Phase 4 Live: Featured Projects Deployed</span>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                Bento Cards + Case Study Modals Active
              </span>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Featured project cards, architectural highlights, live preview links, and interactive case study dialogs are now active and wired directly to your data layer.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div id="certifications" className="rounded-xl border border-border/40 bg-muted/20 p-5 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
                  <Award className="size-4 text-primary" />
                  <span>Next: Phase 5 — Certifications & Achievements</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Credential cards with verification badges (Meta, AWS, freeCodeCamp).
                </p>
              </div>

              <div id="contact" className="rounded-xl border border-border/40 bg-muted/20 p-5 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
                  <Mail className="size-4 text-primary" />
                  <span>Coming: Phase 6 — Contact Form & Footer</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Zod-validated contact form with instant email alerts and global social footer.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Bottom MacOS Dock Navigation */}
      <DockNav />

      {/* Global Footer */}
      <footer className="border-t border-border/40 py-8 px-4 sm:px-6 mb-24 md:mb-20 text-center text-xs text-muted-foreground">
        <p>© 2026 {personalInfo.name}. Designed & engineered with Next.js, Shadcn UI & Magic UI.</p>
      </footer>
    </div>
  );
}
