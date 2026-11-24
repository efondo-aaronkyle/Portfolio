import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { AllProjectsView } from "@/components/sections/all-projects-view";

export const metadata: Metadata = {
  title: "All Projects | Aaron Kyle Efondo",
  description:
    "A complete archive of software systems, web applications, and developer tools built by Aaron Kyle Efondo.",
  openGraph: {
    title: "All Projects | Aaron Kyle Efondo",
    description:
      "A complete archive of software systems, web applications, and developer tools built by Aaron Kyle Efondo.",
    url: "https://aaronkyle.dev/projects",
  },
};

export default function ProjectsPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground flex flex-col selection:bg-primary/20 selection:text-primary">
      {/* Top Sticky Navigation */}
      <Navbar />

      <main id="main-content" className="flex-1 flex flex-col">
        <AllProjectsView />
      </main>
    </div>
  );
}
