"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { portfolioData } from "@/data/portfolio";
import { ThemeToggle } from "@/components/theme-toggle";
import { ScrollProgress } from "@/components/magicui/scroll-progress";
import { buttonVariants } from "@/components/ui/button";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";
import { FileText, Mail, Menu, X } from "lucide-react";

export function Navbar() {
  const { personalInfo } = portfolioData;
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Projects", href: "/projects" },
    { label: "Skills", href: "/skills" },
    { label: "Certifications", href: "/certifications" },
  ];

  const githubUrl = personalInfo.socials.find((s) => s.icon === "github")?.url;
  const linkedinUrl = personalInfo.socials.find((s) => s.icon === "linkedin")?.url;

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/70 backdrop-blur-xl transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          id="navbar-brand-slot"
          className="flex items-center sm:min-w-[180px]"
        >
          <Link
            href="/"
            aria-label="Home"
            className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md transition-opacity hover:opacity-85"
          >
            <Image
              src="/portfolio_logo.png"
              alt="Kyle"
              width={693}
              height={352}
              priority
              className="h-7 sm:h-8 w-auto object-contain select-none"
            />
          </Link>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium text-muted-foreground">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : !link.href.includes("#") && pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                data-tour={`nav-${link.label.toLowerCase()}`}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "px-3 py-1.5 rounded-md transition-colors hover:text-foreground hover:bg-muted/50",
                  isActive && "text-foreground bg-muted/60"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-2">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "size-9 rounded-full text-muted-foreground hover:text-foreground"
              )}
              aria-label="GitHub Profile"
            >
              <Icons.gitHub className="size-4" />
            </a>
          )}

          {linkedinUrl && (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "size-9 rounded-full text-muted-foreground hover:text-foreground"
              )}
              aria-label="LinkedIn Profile"
            >
              <Icons.linkedIn className="size-4" />
            </a>
          )}

          <div className="h-4 w-px bg-border/60 mx-1" />

          <div data-tour="nav-actions" className="inline-flex items-center gap-1">
            <ThemeToggle />

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "sm" }),
                "gap-1.5 text-xs font-medium ml-1 cursor-pointer"
              )}
            >
              <FileText className="size-3.5" />
              <span>CV</span>
            </a>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            className="size-9"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-border/40 bg-background/95 backdrop-blur-lg px-6 py-4 flex flex-col gap-3 animate-in fade-in slide-in-from-top-2">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : !link.href.includes("#") && pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                    isActive && "text-foreground font-semibold"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-border/40 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "size-9")}
                  aria-label="GitHub"
                >
                  <Icons.gitHub className="size-4" />
                </a>
              )}
              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "size-9")}
                  aria-label="LinkedIn"
                >
                  <Icons.linkedIn className="size-4" />
                </a>
              )}
              <a
                href={`mailto:${personalInfo.email}`}
                className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "size-9")}
                aria-label="Email"
              >
                <Mail className="size-4" />
              </a>
            </div>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "sm" }), "gap-1.5 text-xs")}
            >
              <FileText className="size-3.5" />
              <span>CV</span>
            </a>
          </div>
        </div>
      )}
    </header>
      <ScrollProgress className="top-[65px]" />
    </>
  );
}
