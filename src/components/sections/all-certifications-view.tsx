"use client";

import * as React from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Award,
  Calendar,
  ExternalLink,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";

export function AllCertificationsView() {
  const { certifications } = portfolioData;
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredCertifications = React.useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return certifications;
    return certifications.filter((cert) => {
      const matchTitle = cert.title.toLowerCase().includes(q);
      const matchIssuer = cert.issuer.toLowerCase().includes(q);
      const matchSkills = cert.skills.some((s) => s.toLowerCase().includes(q));
      return matchTitle || matchIssuer || matchSkills;
    });
  }, [certifications, searchQuery]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header Section */}
      <section className="pt-24 pb-12 px-4 sm:px-6 max-w-5xl mx-auto w-full">
        <BlurFade delay={0.05}>
          <div className="mb-6">
            <Link
              href="/#certifications"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors group"
            >
              <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" />
              <span>Back to home</span>
            </Link>
          </div>

          <div className="flex flex-col gap-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase">
              <span>Credentials Archive</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
              All Certifications & Workshops
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              A comprehensive directory of verified certifications, specialized bootcamps, and technical workshops validating software engineering, cloud, and programming capabilities.
            </p>
          </div>
        </BlurFade>

        {/* Search & Filter Bar */}
        <BlurFade delay={0.1}>
          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-6 border-b border-border/40">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search certifications, issuers, or competencies..."
                className="pl-9 pr-9 h-10 text-xs sm:text-sm font-sans bg-background/50 border-border/60 focus-visible:border-primary/60"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                  aria-label="Clear search query"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>

            <div className="text-xs font-mono text-muted-foreground shrink-0">
              Showing {filteredCertifications.length} of {certifications.length} credential{certifications.length !== 1 ? "s" : ""}
            </div>
          </div>
        </BlurFade>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {filteredCertifications.length > 0 ? (
            filteredCertifications.map((cert, index) => (
              <BlurFade key={cert.id} delay={0.12 + index * 0.05} className="h-full">
                <Card className="h-full border-border/60 bg-card/60 backdrop-blur-sm p-6 flex flex-col justify-between hover:border-border transition-all shadow-xs hover:shadow-md group">
                  <div>
                    {/* Top Status & Date */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <Badge
                        variant="secondary"
                        className="gap-1.5 py-0.5 px-2 font-mono text-[11px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                      >
                        <ShieldCheck className="size-3.5" />
                        <span>Verified</span>
                      </Badge>

                      <div className="flex items-center gap-1 text-xs font-mono text-muted-foreground">
                        <Calendar className="size-3" />
                        <span>{cert.issueDate}</span>
                      </div>
                    </div>

                    {/* Title & Issuer */}
                    <h2 className="text-lg font-bold text-foreground tracking-tight group-hover:text-primary transition-colors leading-snug mb-1">
                      {cert.title}
                    </h2>
                    <p className="text-xs font-medium text-muted-foreground mb-3 flex items-center gap-1.5">
                      <Award className="size-3.5 text-primary" />
                      <span>{cert.issuer}</span>
                    </p>

                    {/* Credential ID if present */}
                    {cert.credentialId && (
                      <div className="mb-4">
                        <span className="text-[11px] font-mono text-muted-foreground bg-muted/50 px-2 py-0.5 rounded border border-border/40 inline-block">
                          ID: {cert.credentialId}
                        </span>
                      </div>
                    )}

                    {/* Competencies */}
                    <div className="space-y-2 mb-6">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground block">
                        Validated Competencies
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {cert.skills.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono bg-muted/60 text-muted-foreground border border-border/40"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Verification Action */}
                  {cert.credentialUrl && (
                    <div className="pt-4 border-t border-border/40">
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          buttonVariants({ variant: "outline", size: "sm" }),
                          "w-full justify-center gap-2 text-xs font-medium group/btn"
                        )}
                      >
                        <span>Verify Credential</span>
                        <ExternalLink className="size-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      </a>
                    </div>
                  )}
                </Card>
              </BlurFade>
            ))
          ) : (
            <div className="col-span-full py-16 text-center text-muted-foreground space-y-2">
              <p className="text-sm font-medium">No certifications match &quot;{searchQuery}&quot;</p>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-xs font-mono text-primary underline underline-offset-4 cursor-pointer"
              >
                Clear filter
              </button>
            </div>
          )}
        </div>

        {/* Bottom Navigation */}
        <BlurFade delay={0.25}>
          <div className="mt-16 pt-6 border-t border-border/40 flex items-center justify-between gap-4 text-xs font-mono text-muted-foreground">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors cursor-pointer group"
              aria-label="Scroll to top of certifications page"
            >
              <span>Back to top</span>
              <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
            </button>

            <div className="flex items-center gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors group"
              >
                <span>Projects Archive</span>
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/skills"
                className="inline-flex items-center gap-1.5 text-primary hover:underline underline-offset-4 transition-colors group"
              >
                <span>Skills Directory</span>
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </BlurFade>
      </section>
    </div>
  );
}

export default AllCertificationsView;
