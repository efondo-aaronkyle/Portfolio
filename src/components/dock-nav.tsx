"use client";

import * as React from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { Dock, DockIcon } from "@/components/magicui/dock";
import { ThemeToggle } from "@/components/theme-toggle";
import { Icons } from "@/components/icons";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Award,
  Code2,
  FolderGit2,
  Home,
  Mail,
  User,
} from "lucide-react";

export function DockNav() {
  const { personalInfo } = portfolioData;

  const navItems = [
    { label: "Home", href: "#hero", icon: Home },
    { label: "About", href: "#about", icon: User },
    { label: "Projects", href: "#projects", icon: FolderGit2 },
    { label: "Skills", href: "#skills", icon: Code2 },
    { label: "Certifications", href: "#certifications", icon: Award },
    { label: "Contact", href: "#contact", icon: Mail },
  ];

  const githubUrl = personalInfo.socials.find((s) => s.icon === "github")?.url;
  const linkedinUrl = personalInfo.socials.find((s) => s.icon === "linkedin")?.url;

  return (
    <div className="fixed bottom-6 inset-x-0 z-50 flex justify-center pointer-events-none px-4">
      <div className="pointer-events-auto">
        <Dock
          iconSize={38}
          iconMagnification={54}
          iconDistance={110}
          className="border border-border/50 bg-background/80 shadow-lg shadow-black/5 dark:shadow-black/20 backdrop-blur-xl px-3 py-1.5 rounded-full"
        >
          {/* Main Navigation Links */}
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <DockIcon key={item.label} className="text-muted-foreground hover:text-foreground">
                <Tooltip>
                  <TooltipTrigger
                    render={<Link href={item.href} />}
                    aria-label={item.label}
                    className="size-full flex items-center justify-center rounded-full hover:bg-muted/60 transition-colors"
                  >
                    <Icon className="size-4" />
                  </TooltipTrigger>
                  <TooltipContent side="top" sideOffset={8}>
                    <p>{item.label}</p>
                  </TooltipContent>
                </Tooltip>
              </DockIcon>
            );
          })}

          {/* Separator */}
          <div className="h-6 w-px bg-border/60 mx-1 self-center" />

          {/* GitHub */}
          {githubUrl && (
            <DockIcon className="text-muted-foreground hover:text-foreground">
              <Tooltip>
                <TooltipTrigger
                  render={
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                  aria-label="GitHub Profile"
                  className="size-full flex items-center justify-center rounded-full hover:bg-muted/60 transition-colors"
                >
                  <Icons.gitHub className="size-4" />
                </TooltipTrigger>
                <TooltipContent side="top" sideOffset={8}>
                  <p>GitHub</p>
                </TooltipContent>
              </Tooltip>
            </DockIcon>
          )}

          {/* LinkedIn */}
          {linkedinUrl && (
            <DockIcon className="text-muted-foreground hover:text-foreground">
              <Tooltip>
                <TooltipTrigger
                  render={
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                  aria-label="LinkedIn Profile"
                  className="size-full flex items-center justify-center rounded-full hover:bg-muted/60 transition-colors"
                >
                  <Icons.linkedIn className="size-4" />
                </TooltipTrigger>
                <TooltipContent side="top" sideOffset={8}>
                  <p>LinkedIn</p>
                </TooltipContent>
              </Tooltip>
            </DockIcon>
          )}

          {/* Separator */}
          <div className="h-6 w-px bg-border/60 mx-1 self-center" />

          {/* Theme Switcher in Dock */}
          <DockIcon className="flex items-center justify-center">
            <ThemeToggle />
          </DockIcon>
        </Dock>
      </div>
    </div>
  );
}
