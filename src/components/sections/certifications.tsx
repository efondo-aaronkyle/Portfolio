"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { BlurFade } from "@/components/magicui/blur-fade";
import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button";
import { TiltedCard } from "@/components/reactbits/tilted-card";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import {
  ORGANIZATIONS_SUMMARY,
  type OrganizationSummary,
} from "@/data/certifications-data";
import { cn } from "@/lib/utils";

const FEATURED_ORGS = ORGANIZATIONS_SUMMARY.filter((org) => org.id !== "codecred");

export function CertificationsSection() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;

    const update = () => {
      setCount(api.scrollSnapList().length);
      setCurrent(api.selectedScrollSnap());
    };

    update();
    api.on("select", update);
    api.on("reInit", update);

    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  return (
    <section id="certifications" className="py-14 sm:py-16 lg:py-20 px-4 sm:px-6 max-w-7xl mx-auto w-full">
      {/* Section Header */}
      <BlurFade delay={0.05}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="flex flex-col gap-1.5 sm:gap-2 min-w-0 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase">
              <span>Certifications</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
              Verified skills and continuous learning.
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Certificates that back up my hands-on development skills.
            </p>
          </div>

          <div className="shrink-0 self-start sm:self-center">
            <InteractiveHoverButton
              text="All Certifications"
              href="/certifications"
              className="whitespace-nowrap"
            />
          </div>
        </div>
      </BlurFade>

      {/* Carousel on Mobile & Tablet (< lg), Full 3-Column Row on Desktop (lg+) */}
      <div className={cn("relative", count > 1 ? "px-0 sm:px-12" : "px-0")}>
        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4 lg:-ml-6 items-stretch">
            {FEATURED_ORGS.map((org: OrganizationSummary, index: number) => (
              <CarouselItem
                key={org.id}
                className="pl-4 lg:pl-6 basis-full sm:basis-1/2 lg:basis-1/3 flex"
              >
                <div className="py-1.5 w-full h-full">
                  <BlurFade delay={0.1 + index * 0.06} className="h-full">
                    <Link
                      href={`/certifications?org=${org.id}`}
                      className="group block h-full focus:outline-hidden"
                    >
                      <TiltedCard
                        rotateAmplitude={14}
                        scaleOnHover={1.03}
                        className="h-full"
                      >
                        <div className="h-full rounded-2xl border border-border/60 bg-card/60 backdrop-blur-md p-2.5 sm:p-3 lg:p-3.5 flex flex-col hover:border-primary/50 transition-all shadow-xs hover:shadow-xl group/card">
                          {/* Company Logo Image (Cisco, DataCamp, HackerRank) */}
                          <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-border/70 bg-muted/60 dark:bg-[#0C0C0F]/60 shadow-sm group-hover/card:border-primary/40 transition-all duration-300">
                            <Image
                              src={org.logoImage}
                              alt={`${org.name} Logo`}
                              fill
                              className="object-cover transition-transform duration-500 group-hover/card:scale-105"
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            />

                            {/* High-Contrast Readable Badge */}
                            <div className="absolute top-2 right-2 lg:top-2.5 lg:right-2.5">
                              <Badge
                                variant="outline"
                                className="bg-[#0C0C0F]/85 hover:bg-[#0C0C0F]/85 text-[#F4F4F5] border border-white/15 backdrop-blur-md px-2 py-0.5 lg:px-2.5 font-mono text-[10px] lg:text-[11px] font-medium shadow-md pointer-events-none"
                              >
                                <span>{org.count} {org.countLabel}</span>
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </TiltedCard>
                    </Link>
                  </BlurFade>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          {count > 1 && (
            <>
              <CarouselPrevious className="hidden sm:inline-flex" />
              <CarouselNext className="hidden sm:inline-flex" />
            </>
          )}
        </Carousel>

        {/* Indicator dots under the Carousel (only shown when multiple slides exist) */}
        {count > 1 && (
          <div className="flex items-center justify-center gap-2 mt-5">
            {Array.from({ length: count }).map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => api?.scrollTo(index)}
                aria-label={`Go to certification slide ${index + 1}`}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                  current === index
                    ? "w-6 bg-primary shadow-xs shadow-primary/30"
                    : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                )}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default CertificationsSection;
