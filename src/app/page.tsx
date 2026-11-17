import { portfolioData } from "@/data/portfolio";
import { Navbar } from "@/components/navbar";
import { DockNav } from "@/components/dock-nav";
import { HeroSection } from "@/components/sections/hero";
import { Code2, FolderGit2, Sparkles, User } from "lucide-react";

export default function Home() {
  const { personalInfo } = portfolioData;

  return (
    <div className="relative min-h-screen bg-background text-foreground flex flex-col selection:bg-primary/20 selection:text-primary">
      {/* Top Navbar */}
      <Navbar />

      <main className="flex-1 flex flex-col">
        {/* Phase 2: Hero Section */}
        <HeroSection />

        {/* Temporary Section Anchors & Phase 2 Status Card */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 w-full">
          {/* Phase 2 Completion Badge */}
          <div className="rounded-2xl border border-border/60 bg-card p-6 sm:p-8 flex flex-col gap-6 shadow-sm">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                <Sparkles className="size-4" />
                <span>Phase 2 Live: Navigation & Hero Deployed</span>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                Magic UI Dock + BlurFade + Particles Active
              </span>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Phase 2 delivers a responsive top navigation bar, an interactive MacOS-style dock with tooltips, and an animated Hero section with particles and staggered typography entrance.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div id="about" className="rounded-xl border border-border/40 bg-muted/20 p-5 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
                  <User className="size-4 text-primary" />
                  <span>#about</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Up next in Phase 3: Bento-style About summary, background story, and downloadable CV.
                </p>
              </div>

              <div id="skills" className="rounded-xl border border-border/40 bg-muted/20 p-5 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
                  <Code2 className="size-4 text-primary" />
                  <span>#skills</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Up next in Phase 3: Interactive infinite marquee & categorized tech stack grid.
                </p>
              </div>

              <div id="projects" className="rounded-xl border border-border/40 bg-muted/20 p-5 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
                  <FolderGit2 className="size-4 text-primary" />
                  <span>#projects</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Coming in Phase 4: Bento grid cards with live demo & GitHub repository links.
                </p>
              </div>
            </div>

            <div id="certifications" className="sr-only">
              Certifications section anchor
            </div>
            <div id="contact" className="sr-only">
              Contact section anchor
            </div>
          </div>
        </section>
      </main>

      {/* Floating Bottom MacOS Dock Navigation */}
      <DockNav />

      {/* Footer */}
      <footer className="border-t border-border/40 py-8 px-4 sm:px-6 mb-24 md:mb-20 text-center text-xs text-muted-foreground">
        <p>© 2026 {personalInfo.name}. Designed & engineered with Next.js, Shadcn UI & Magic UI.</p>
      </footer>
    </div>
  );
}
