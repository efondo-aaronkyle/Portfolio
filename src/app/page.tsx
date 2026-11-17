import { Navbar } from "@/components/navbar";
import { DockNav } from "@/components/dock-nav";
import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { SkillsSection } from "@/components/sections/skills";
import { ProjectsSection } from "@/components/sections/projects";
import { CertificationsSection } from "@/components/sections/certifications";
import { ContactSection } from "@/components/sections/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground flex flex-col selection:bg-primary/20 selection:text-primary">
      {/* Top Sticky Navigation */}
      <Navbar />

      <main id="main-content" className="flex-1 flex flex-col">
        {/* Section 00: Hero Presentation */}
        <HeroSection />

        {/* Section 01: About Me Bento */}
        <AboutSection />

        {/* Section 02: Tech Stacks & Marquee */}
        <SkillsSection />

        {/* Section 03: Featured Projects Showcase */}
        <ProjectsSection />

        {/* Section 04: Certifications & Credentials */}
        <CertificationsSection />

        {/* Section 05: Contact & Inquiries */}
        <ContactSection />
      </main>

      {/* Floating Bottom MacOS Dock Navigation */}
      <DockNav />

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
