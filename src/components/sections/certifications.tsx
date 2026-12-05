"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { BlurFade } from "@/components/magicui/blur-fade";
import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button";
import { TiltedCard } from "@/components/reactbits/tilted-card";
import { Badge } from "@/components/ui/badge";
import {
  ORGANIZATIONS_SUMMARY,
  type OrganizationSummary,
} from "@/data/certifications-data";
import { cn } from "@/lib/utils";

const FEATURED_ORGS = ORGANIZATIONS_SUMMARY.filter((org) => org.id !== "codecred");

export function CertificationsSection() {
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
              Certificates that back up my hands-on development skills.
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

      {/* 3 Organization Cards using TiltedCard & Company Logos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {FEATURED_ORGS.map((org: OrganizationSummary, index: number) => (
          <BlurFade key={org.id} delay={0.1 + index * 0.06} className="h-full">
            <Link
              href={`/certifications?org=${org.id}`}
              className="group block h-full focus:outline-hidden"
            >
              <TiltedCard
                rotateAmplitude={14}
                scaleOnHover={1.03}
                className="h-full"
              >
                <div className="h-full rounded-2xl border border-border/60 bg-card/60 backdrop-blur-md p-3 sm:p-3.5 flex flex-col hover:border-primary/50 transition-all shadow-xs hover:shadow-xl group/card">
                  {/* Company Logo Image (Cisco, DataCamp, HackerRank) */}
                  <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-border/50 bg-black/40 shadow-sm group-hover/card:border-primary/40 transition-all duration-300">
                    <Image
                      src={org.logoImage}
                      alt={`${org.name} Logo`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover/card:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />

                    {/* High-Contrast Readable Badge */}
                    <div className="absolute top-2.5 right-2.5">
                      <Badge
                        variant="outline"
                        className="bg-black/80 hover:bg-black/80 text-white border border-white/20 backdrop-blur-md px-2.5 py-0.5 font-mono text-[11px] font-medium shadow-md pointer-events-none"
                      >
                        <span>{org.count} {org.countLabel}</span>
                      </Badge>
                    </div>
                  </div>
                </div>
              </TiltedCard>
            </Link>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}

export default CertificationsSection;
