import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/sections/hero";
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
        {/* Section 00: Hero & About Me Presentation */}
        <HeroSection />

        {/* Section 01: Tech Stacks & Marquee */}
        <SkillsSection />

        {/* Section 02: Featured Projects Showcase */}
        <ProjectsSection />

        {/* Section 03: Certifications & Credentials */}
        <CertificationsSection />

        {/* Section 04: Contact & Inquiries */}
        <ContactSection />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
