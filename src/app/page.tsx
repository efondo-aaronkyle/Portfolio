import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/sections/hero";
import { SkillsSection } from "@/components/sections/skills";
import { ProjectsSection } from "@/components/sections/projects";
import { CertificationsSection } from "@/components/sections/certifications";
import { ContactSection } from "@/components/sections/contact";
import { HomepageGuideTour } from "@/components/homepage-guide-tour";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground flex flex-col">
      {/* Top Sticky Navigation */}
      <Navbar />

      <main id="main-content" className="flex-1 flex flex-col">
        {/* Section 00: Hero & About Me Presentation */}
        <HeroSection />

        {/* Section 01: Featured Projects Showcase */}
        <ProjectsSection />

        {/* Section 02: Tech Stacks & Marquee */}
        <SkillsSection />

        {/* Section 03: Certifications */}
        <CertificationsSection />

        {/* Section 04: Contact & Inquiries */}
        <ContactSection />
      </main>

      {/* Interactive Guided Cursor Tour (Homepage Desktop) */}
      <HomepageGuideTour />
    </div>
  );
}
