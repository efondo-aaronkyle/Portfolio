import type { Metadata } from "next";
import { Suspense } from "react";
import { Navbar } from "@/components/navbar";
import { AllSkillsView } from "@/components/sections/all-skills-view";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "A complete inventory of programming languages, frameworks, libraries, databases, and developer tools mastered by Aaron Kyle Efondo.",
  openGraph: {
    title: "Skills | Aaron Kyle Efondo",
    description:
      "A complete inventory of programming languages, frameworks, libraries, databases, and developer tools mastered by Aaron Kyle Efondo.",
    url: "https://aaronkyle.dev/skills",
  },
};

export default function SkillsPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground flex flex-col selection:bg-primary/20 selection:text-primary">
      {/* Top Sticky Navigation */}
      <Navbar />

      <main id="main-content" className="flex-1 flex flex-col">
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-xs font-mono text-muted-foreground">Loading skills inventory...</div>}>
          <AllSkillsView />
        </Suspense>
      </main>
    </div>
  );
}
