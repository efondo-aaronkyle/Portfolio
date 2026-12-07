"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";
import { useMounted } from "@/hooks/use-mounted";
import CardSwap, { Card, type CardSwapHandle } from "@/components/reactbits/card-swap";
import { Badge } from "@/components/ui/badge";
import {
  ALL_CERTIFICATIONS,
  ORGANIZATIONS_SUMMARY,
  type CertificationItem,
} from "@/data/certifications-data";
import { cn } from "@/lib/utils";
import {
  ArrowDown,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

interface CertificationsHeroProps {
  onSelectOrg?: (orgId: string) => void;
}

// 6 Highlight Credentials for 3D CardSwap: Sequence is Cisco -> DataCamp -> HackerRank -> CodeCred
const SWAP_CERT_IDS = [
  "cisco-js",
  "dc-supervised-learning",
  "hr-python",
  "codecred-html",
  "cisco-cybersecurity",
  "dc-cleaning-data-ai",
] as const;

const SWAP_CERTIFICATIONS = SWAP_CERT_IDS.map((id) =>
  ALL_CERTIFICATIONS.find((c) => c.id === id)
).filter((c): c is CertificationItem => Boolean(c));

export function CertificationsHero({
  onSelectOrg,
}: CertificationsHeroProps) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isMobile, setIsMobile] = React.useState(false);
  const cardSwapRef = React.useRef<CardSwapHandle>(null);

  const { resolvedTheme } = useTheme();
  const mounted = useMounted();
  const currentTheme = mounted && resolvedTheme === "light" ? "light" : "dark";

  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const activeCert = SWAP_CERTIFICATIONS[activeIndex] || SWAP_CERTIFICATIONS[0];

  const handleSelectCard = (idx: number) => {
    if (idx === activeIndex) return;
    setActiveIndex(idx);
    cardSwapRef.current?.goToIndex(idx);
  };

  const handleSelectOrg = (orgId: string) => {
    const targetIdx = SWAP_CERTIFICATIONS.findIndex((c) => c.organization === orgId);
    if (targetIdx !== -1) {
      handleSelectCard(targetIdx);
    }
    onSelectOrg?.(orgId);
  };

  return (
    <section
      id="certifications-hero"
      className="relative w-full pt-6 pb-12 sm:pt-8 sm:pb-16 border-b border-border/40 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Breadcrumb Navigation (Image 3 Style) */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-mono text-muted-foreground mb-5 sm:mb-8"
        >
          <Link
            href="/"
            className="hover:text-foreground transition-colors"
          >
            Home
          </Link>
          <span className="text-muted-foreground/40">/</span>
          <span className="text-foreground font-medium">Certifications</span>
        </nav>

        {/* Hero Main Grid: Headline -> CardSwap -> Directory & Stats on Mobile/Tablet; 2-Column Split on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-x-12 lg:gap-y-0 items-start">
          {/* Block 1: Bold Editorial Headline - Strictly 2 Lines */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
            <h1 className="text-[1.75rem] sm:text-4xl lg:text-[2.4rem] xl:text-[2.85rem] font-bold tracking-tight text-foreground leading-[1.12] mb-0 lg:mb-8">
              <span className="block sm:whitespace-nowrap">Verified Credentials,</span>
              <span className="italic font-serif font-normal text-primary block sm:whitespace-nowrap">
                earned through dedication.
              </span>
            </h1>
          </div>

          {/* Block 2: 3D CardSwap Showcase (Directly under headline on Mobile/Tablet, Right Column on Desktop) */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2 flex items-center justify-center relative lg:self-stretch">
            {/* 3D CardSwap Component */}
            <div className="w-full h-[305px] sm:h-[440px] md:h-[490px] lg:h-auto lg:min-h-[520px] flex items-center justify-center">
              <CardSwap
                ref={cardSwapRef}
                theme={currentTheme}
                width={520}
                height={390}
                cardDistance={isMobile ? 24 : 46}
                verticalDistance={isMobile ? 22 : 36}
                depth={isMobile ? 48 : 68}
                skewAmount={4}
                visibleCards={isMobile ? 3 : 4}
                delay={4200}
                autoplay={true}
                pauseOnHover={true}
                draggable={true}
                onChange={(index) => setActiveIndex(index)}
                className="w-full h-full cursor-pointer"
              >
                {SWAP_CERTIFICATIONS.map((cert) => (
                  <Card
                    key={cert.id}
                    className="p-3.5 sm:p-4 flex flex-col justify-between h-full border border-border/70 select-none bg-card/90 backdrop-blur-md"
                  >
                    {/* Window Titlebar */}
                    <div className="flex items-center justify-between border-b border-border/50 pb-2 mb-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="size-2 rounded-full bg-red-500/80 inline-block" />
                          <span className="size-2 rounded-full bg-yellow-500/80 inline-block" />
                          <span className="size-2 rounded-full bg-emerald-500/80 inline-block" />
                        </div>
                        <span className="text-xs font-mono font-medium text-foreground truncate ml-1">
                          {cert.title}
                        </span>
                      </div>

                      <Badge
                        variant="secondary"
                        className="text-[10px] font-mono shrink-0 gap-1 bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                      >
                        <ShieldCheck className="size-3" />
                        <span>Verified</span>
                      </Badge>
                    </div>

                    {/* Certificate Preview Image Frame */}
                    <div className="relative aspect-[16/10] w-full rounded-md overflow-hidden border border-border/70 bg-muted/60 dark:bg-[#0C0C0F]/60 my-auto shadow-xs flex items-center justify-center">
                      <Image
                        src={cert.imagePreview}
                        alt={`${cert.title} Certificate`}
                        fill
                        className="object-contain p-1.5 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, 500px"
                      />
                    </div>

                    {/* Card Footer: Issuer & Skills */}
                    <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground mt-2">
                      <span className="truncate">{cert.issuer}</span>
                      <div className="flex items-center gap-1 shrink-0 ml-2">
                        {cert.skills.slice(0, 2).map((s) => (
                          <span
                            key={s}
                            className="px-1.5 py-0.5 rounded bg-muted/60 text-[10px]"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Card>
                ))}
              </CardSwap>
            </div>

            {/* Vertical Pill Step Indicator (Desktop XL only, matching Projects & Skills Hero) */}
            <div
              className="hidden xl:flex flex-col items-center gap-1.5 absolute -right-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-md border border-border/60 rounded-full px-1.5 py-2 z-20 shadow-xs"
              aria-label="Active certificate pagination"
            >
              {SWAP_CERTIFICATIONS.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectCard(idx)}
                  className={cn(
                    "text-[10px] font-mono transition-all rounded-full flex items-center justify-center cursor-pointer",
                    activeIndex === idx
                      ? "size-6 bg-primary text-primary-foreground font-bold shadow-xs scale-110"
                      : "size-5 text-muted-foreground/60 hover:text-foreground hover:bg-muted/50"
                  )}
                  aria-label={`Jump to certificate 0${idx + 1}`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Block 3: Interactive Numbered Organization Directory & Metrics (Below CardSwap on Mobile/Tablet, Left Col Row 2 on Desktop) */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 flex flex-col justify-between">
            {/* Interactive Numbered Organization Directory */}
            <div className="border-t border-b border-border/50 divide-y divide-border/40 mb-6 lg:mb-8">
              {ORGANIZATIONS_SUMMARY.map((org, idx) => {
                const itemNum = String(idx + 1).padStart(2, "0");
                const isSelected = activeCert.organization === org.id;

                return (
                  <button
                    key={org.id}
                    type="button"
                    onClick={() => handleSelectOrg(org.id)}
                    onMouseEnter={() => handleSelectOrg(org.id)}
                    className={cn(
                      "w-full py-3 sm:py-3.5 lg:py-4 text-left flex items-center justify-between gap-3 transition-all duration-200 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm px-1",
                      isSelected
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                    aria-label={`Select ${org.name}`}
                    aria-current={isSelected ? "true" : undefined}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={cn(
                          "text-xs font-mono transition-colors shrink-0",
                          isSelected
                            ? "text-primary font-bold"
                            : "text-muted-foreground/60 group-hover:text-foreground"
                        )}
                      >
                        {itemNum}
                      </span>
                      <span
                        className={cn(
                          "text-sm sm:text-base font-semibold tracking-tight truncate transition-colors",
                          isSelected
                            ? "text-foreground font-bold"
                            : "text-muted-foreground group-hover:text-foreground"
                        )}
                      >
                        {org.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <Badge
                        variant={isSelected ? "default" : "outline"}
                        className="text-[10px] font-mono hidden sm:inline-flex"
                      >
                        {org.count} {org.countLabel}
                      </Badge>
                      <ArrowUpRight
                        className={cn(
                          "size-3.5 sm:size-4 transition-all duration-200",
                          isSelected
                            ? "text-primary translate-x-0.5 -translate-y-0.5 opacity-100"
                            : "opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        )}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Row: Single-Row 5-Column Metrics Grid & Directory Scroll Anchor */}
            <div>
              <div className="grid grid-cols-5 gap-2 sm:gap-4 mb-6">
                <div>
                  <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-muted-foreground block mb-1 truncate">
                    Total
                  </span>
                  <span className="text-xl sm:text-2xl lg:text-3xl font-bold font-mono text-foreground">
                    42
                  </span>
                </div>
                <div>
                  <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-muted-foreground block mb-1 truncate">
                    DataCamp
                  </span>
                  <span className="text-xl sm:text-2xl lg:text-3xl font-bold font-mono text-foreground">
                    33
                  </span>
                </div>
                <div>
                  <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-muted-foreground block mb-1 truncate">
                    HackerRank
                  </span>
                  <span className="text-xl sm:text-2xl lg:text-3xl font-bold font-mono text-foreground">
                    05
                  </span>
                </div>
                <div>
                  <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-muted-foreground block mb-1 truncate">
                    Cisco
                  </span>
                  <span className="text-xl sm:text-2xl lg:text-3xl font-bold font-mono text-foreground">
                    03
                  </span>
                </div>
                <div>
                  <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-muted-foreground block mb-1 truncate">
                    CodeCred
                  </span>
                  <span className="text-xl sm:text-2xl lg:text-3xl font-bold font-mono text-foreground">
                    01
                  </span>
                </div>
              </div>

              <a
                href="#directory"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors group cursor-pointer"
              >
                <span>View all certifications</span>
                <ArrowDown className="size-3.5 transition-transform group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CertificationsHero;
