"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CertificationsHero } from "@/components/sections/certifications-hero";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Card } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import {
  ALL_CERTIFICATIONS,
  type CertificationOrg,
} from "@/data/certifications-data";
import { cn } from "@/lib/utils";
import {
  ArrowUp,
  ArrowUpRight,
  ExternalLink,
  Search,
  X,
} from "lucide-react";

type OrgFilter = "all" | CertificationOrg;

const ORG_TABS = [
  { id: "all", label: "All" },
  { id: "cisco", label: "Cisco" },
  { id: "datacamp", label: "DataCamp" },
  { id: "hackerrank", label: "HackerRank" },
  { id: "codecred", label: "CodeCred" },
] as const;

export function AllCertificationsView() {
  const searchParams = useSearchParams();
  const orgParam = searchParams.get("org") as OrgFilter | null;

  const validOrgParam: OrgFilter | null =
    orgParam && ["cisco", "datacamp", "hackerrank", "codecred"].includes(orgParam)
      ? orgParam
      : null;

  const [selectedOrgState, setSelectedOrgState] = React.useState<{
    param: OrgFilter | null;
    value: OrgFilter;
  }>(() => ({
    param: validOrgParam,
    value: validOrgParam ?? "all",
  }));

  const selectedOrg: OrgFilter =
    selectedOrgState.param === validOrgParam
      ? selectedOrgState.value
      : (validOrgParam ?? "all");

  const setSelectedOrg = React.useCallback(
    (next: OrgFilter) => {
      setSelectedOrgState({ param: validOrgParam, value: next });
    },
    [validOrgParam]
  );

  const [searchQuery, setSearchQuery] = React.useState("");
  const [carouselApi, setCarouselApi] = React.useState<CarouselApi>();
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [slideCount, setSlideCount] = React.useState(0);

  // Compute counts per organization
  const counts = React.useMemo(() => {
    const c: Record<string, number> = {
      all: ALL_CERTIFICATIONS.length,
      datacamp: 0,
      hackerrank: 0,
      cisco: 0,
      codecred: 0,
    };
    ALL_CERTIFICATIONS.forEach((cert) => {
      if (c[cert.organization] !== undefined) {
        c[cert.organization]++;
      }
    });
    return c;
  }, []);

  // Filter certifications by tab and search
  const filteredCertifications = React.useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return ALL_CERTIFICATIONS.filter((cert) => {
      const matchOrg = selectedOrg === "all" || cert.organization === selectedOrg;
      if (!matchOrg) return false;

      if (!q) return true;
      const matchTitle = cert.title.toLowerCase().includes(q);
      const matchIssuer = cert.issuer.toLowerCase().includes(q);
      const matchSkills = cert.skills.some((s) => s.toLowerCase().includes(q));
      return matchTitle || matchIssuer || matchSkills;
    });
  }, [selectedOrg, searchQuery]);

  React.useEffect(() => {
    if (!carouselApi) return;

    const update = () => {
      setSlideCount(carouselApi.scrollSnapList().length);
      setCurrentSlide(carouselApi.selectedScrollSnap());
    };

    update();
    carouselApi.on("select", update);
    carouselApi.on("reInit", update);

    return () => {
      carouselApi.off("select", update);
      carouselApi.off("reInit", update);
    };
  }, [carouselApi]);

  React.useEffect(() => {
    if (!carouselApi) return;
    carouselApi.reInit();
    carouselApi.scrollTo(0);
  }, [carouselApi, selectedOrg, searchQuery]);

  // Sliding window of up to 7 dots so large lists (e.g. 42 certs) never overflow
  const visibleDotIndices = React.useMemo(() => {
    const maxDots = 7;
    if (slideCount <= maxDots) {
      return Array.from({ length: slideCount }, (_, i) => i);
    }
    const half = Math.floor(maxDots / 2);
    let start = Math.max(0, currentSlide - half);
    const end = Math.min(slideCount, start + maxDots);
    start = Math.max(0, end - maxDots);
    return Array.from({ length: end - start }, (_, i) => start + i);
  }, [slideCount, currentSlide]);

  const renderCertCard = (cert: (typeof ALL_CERTIFICATIONS)[number]) => (
    <Card className="h-full border-border/60 bg-card/60 backdrop-blur-sm p-4 flex flex-col justify-between gap-4 hover:border-border transition-all shadow-xs hover:shadow-md group">
      <div>
        {/* Certificate Visual Image Preview */}
        <div className="relative aspect-[16/11] w-full rounded-lg overflow-hidden border border-border/70 bg-muted/60 dark:bg-[#0C0C0F]/60 mb-3 shadow-xs flex items-center justify-center">
          <Image
            src={cert.imagePreview}
            alt={`${cert.title} Certificate`}
            fill
            className="object-contain p-1.5"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>

        {/* Certificate Title */}
        <h2 className="text-base font-bold text-foreground tracking-tight group-hover:text-primary transition-colors leading-snug mb-1 line-clamp-2">
          {cert.title}
        </h2>
        <p className="text-xs font-medium text-muted-foreground mb-3">
          {cert.issuer}
        </p>

        {/* Validated Skills */}
        <div className="flex flex-wrap gap-1.5">
          {cert.skills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-muted/60 text-muted-foreground border border-border/40"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Action: View Official PDF Certificate */}
      {cert.pdfUrl && (
        <a
          href={cert.pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "w-full justify-center gap-1.5 text-xs font-medium hover:bg-primary/10 hover:border-primary/50 hover:text-primary transition-all cursor-pointer"
          )}
        >
          <span>View Certificate (PDF)</span>
          <ExternalLink className="size-3" />
        </a>
      )}
    </Card>
  );

  return (
    <div className="flex flex-col min-h-screen">
      {/* Editorial 3D Hero Section */}
      <CertificationsHero
        onSelectOrg={(orgId) => setSelectedOrg(orgId as OrgFilter)}
      />

      {/* Complete Directory Section */}
      <section
        id="directory"
        className="py-12 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto w-full flex-1 flex flex-col scroll-mt-20"
      >
        <BlurFade delay={0.05}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
            <div className="flex flex-col gap-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase">
                <span>Credentials Directory</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                All Verified Certifications & Courses
              </h2>
            </div>
          </div>
        </BlurFade>

        {/* Filter Controls Bar (Matching Projects & Skills layout) */}
        <BlurFade delay={0.1}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3.5 sm:gap-4">
            {/* Organization Filter Chips */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {ORG_TABS.map((tab) => {
                const isSelected = selectedOrg === tab.id;
                const count = counts[tab.id] || 0;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedOrg(tab.id as OrgFilter)}
                    className={cn(
                      "px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-medium rounded-lg border transition-all cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isSelected
                        ? "bg-primary text-primary-foreground border-primary shadow-xs font-semibold"
                        : "bg-background border-border/70 text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    )}
                  >
                    {tab.label} ({count})
                  </button>
                );
              })}
            </div>

            {/* Real-time Search Box */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search certificates, technologies, or keywords..."
                className="w-full h-9 pl-9 pr-8 text-xs bg-background rounded-lg border border-border/70 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>
          </div>
        </BlurFade>

        {/* Certifications: Carousel on Mobile & Tablet (< lg), 3-Column Grid on Desktop (lg+) */}
        {filteredCertifications.length > 0 ? (
          <div className="mt-6 sm:mt-8">
            {/* Mobile & Tablet Carousel (< 1024px): 1 card on phones, 2 cards on tablets */}
            <div
              className={cn(
                "relative lg:hidden",
                slideCount > 1 ? "px-0 sm:px-12" : "px-0"
              )}
            >
              <Carousel
                setApi={setCarouselApi}
                opts={{
                  align: "start",
                }}
                className="w-full"
              >
                <CarouselContent className="-ml-4 sm:-ml-5 items-stretch">
                  {filteredCertifications.map((cert) => (
                    <CarouselItem
                      key={cert.id}
                      className="pl-4 sm:pl-5 basis-full sm:basis-1/2 flex"
                    >
                      <div className="py-1 w-full h-full">
                        {renderCertCard(cert)}
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                {slideCount > 1 && (
                  <>
                    <CarouselPrevious className="hidden sm:inline-flex" />
                    <CarouselNext className="hidden sm:inline-flex" />
                  </>
                )}
              </Carousel>

              {/* Indicator Dots under the Carousel (matching Projects & Skills carousels) */}
              {slideCount > 1 && (
                <div className="flex items-center justify-center gap-2 mt-5">
                  {visibleDotIndices.map((index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => carouselApi?.scrollTo(index)}
                      aria-label={`Go to certification slide ${index + 1}`}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                        currentSlide === index
                          ? "w-6 bg-primary shadow-xs shadow-primary/30"
                          : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                      )}
                    />
                  ))}
                  {slideCount > 7 && (
                    <span className="ml-1.5 text-[11px] font-mono text-muted-foreground tabular-nums">
                      {String(currentSlide + 1).padStart(2, "0")}/{String(slideCount).padStart(2, "0")}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Desktop 3-Column Grid (>= 1024px) */}
            <div className="hidden lg:grid lg:grid-cols-3 gap-6">
              {filteredCertifications.map((cert, index) => (
                <BlurFade
                  key={cert.id}
                  delay={0.08 + Math.min(index * 0.03, 0.4)}
                  className="h-full"
                >
                  {renderCertCard(cert)}
                </BlurFade>
              ))}
            </div>
          </div>
        ) : (
          <div className="py-16 text-center text-muted-foreground space-y-3 mt-8">
            <p className="text-sm font-medium">
              No certifications found matching &quot;{searchQuery}&quot; in {selectedOrg}
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchQuery("");
                setSelectedOrg("all");
              }}
              className="text-xs font-mono cursor-pointer"
            >
              Reset filters
            </Button>
          </div>
        )}

        {/* Bottom Navigation */}
        <BlurFade delay={0.25}>
          <div className="pt-6 flex items-center justify-between gap-4 text-xs font-mono text-muted-foreground">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors cursor-pointer group"
              aria-label="Scroll to top of certifications page"
            >
              <span>Back to top</span>
              <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
            </button>

            {/* Right: Get in touch */}
            <Link
              href="/#contact"
              className="inline-flex items-center gap-1.5 text-primary hover:underline underline-offset-4 transition-colors group cursor-pointer"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </BlurFade>
      </section>
    </div>
  );
}

export default AllCertificationsView;
