"use client";

import * as React from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/icons";
import { ArrowUp, Heart, Mail } from "lucide-react";

export function Footer() {
  const { personalInfo } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const githubUrl = personalInfo.socials.find((s) => s.icon === "github")?.url;
  const linkedinUrl = personalInfo.socials.find((s) => s.icon === "linkedin")?.url;

  return (
    <footer className="border-t border-border/40 bg-background/50 backdrop-blur-sm py-12 px-4 sm:px-6 mb-24 md:mb-20">
      <div className="max-w-5xl mx-auto flex flex-col gap-8">
        {/* Top Row: Brand & Back to Top */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2.5">
            <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground text-xs font-mono font-bold">
              {personalInfo.preferredName.charAt(0)}
            </span>
            <div className="flex flex-col">
              <span className="font-bold text-sm tracking-tight text-foreground">
                {personalInfo.name}
              </span>
              <span className="text-[11px] text-muted-foreground font-mono">
                {personalInfo.role}
              </span>
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={scrollToTop}
            className="gap-1.5 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="size-3.5" />
          </Button>
        </div>

        {/* Navigation & Social Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-border/30">
          <nav className="flex flex-wrap items-center gap-4 text-xs font-medium text-muted-foreground">
            <Link href="#about" className="hover:text-foreground transition-colors">
              About
            </Link>
            <Link href="#projects" className="hover:text-foreground transition-colors">
              Projects
            </Link>
            <Link href="#skills" className="hover:text-foreground transition-colors">
              Skills
            </Link>
            <Link href="#certifications" className="hover:text-foreground transition-colors">
              Certifications
            </Link>
            <Link href="#contact" className="hover:text-foreground transition-colors">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Icons.gitHub className="size-4" />
              </a>
            )}
            {linkedinUrl && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Icons.linkedIn className="size-4" />
              </a>
            )}
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email Address"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Mail className="size-4" />
            </a>
          </div>
        </div>

        {/* Copyright & Colophon */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-4 border-t border-border/20 text-[11px] text-muted-foreground">
          <p>© 2026 {personalInfo.name}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Engineered with Next.js 16, TypeScript, Shadcn UI & Magic UI.
          </p>
        </div>
      </div>
    </footer>
  );
}
