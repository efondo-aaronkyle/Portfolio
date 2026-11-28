"use client";

import * as React from "react";
import { portfolioData } from "@/data/portfolio";
import { BlurFade } from "@/components/magicui/blur-fade";
import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Award,
  Calendar,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";

export function CertificationsSection() {
  const { certifications } = portfolioData;
  const featuredCertifications = certifications
    .filter((cert) => cert.featured)
    .slice(0, 3);

  return (
    <section id="certifications" className="py-20 px-4 sm:px-6 max-w-5xl mx-auto w-full">
      {/* Section Header */}
      <BlurFade delay={0.05}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase">
              <span>Certifications</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Verified skills and continuous learning.
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Certificates and workshops that back up my hands-on development skills.
            </p>
          </div>

          <div className="shrink-0 self-start md:self-center">
            <InteractiveHoverButton
              text="All Certifications"
              href="/certifications"
            />
          </div>
        </div>
      </BlurFade>

      {/* Certifications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {featuredCertifications.map((cert, index) => (
          <BlurFade key={cert.id} delay={0.1 + index * 0.06} className="h-full">
            <Card className="h-full border-border/60 bg-card/60 backdrop-blur-sm p-6 flex flex-col justify-between hover:border-border transition-all shadow-xs hover:shadow-md group">
              <div>
                {/* Top Badge & Issue Date */}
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
                <h3 className="text-lg font-bold text-foreground tracking-tight group-hover:text-primary transition-colors leading-snug mb-1">
                  {cert.title}
                </h3>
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

                {/* Validated Skills */}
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

              {/* External Verification Link */}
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
        ))}
      </div>
    </section>
  );
}
