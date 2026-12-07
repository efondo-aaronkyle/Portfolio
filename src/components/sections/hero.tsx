"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";
import { portfolioData } from "@/data/portfolio";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Particles } from "@/components/magicui/particles";
import { TechText } from "@/components/reactbits/tech-text";
import { CircularText } from "@/components/reactbits/circular-text";
import { TiltedCard } from "@/components/reactbits/tilted-card";
import { buttonVariants } from "@/components/ui/button";
import { Icons } from "@/components/icons";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";
import { ArrowUpRight, FileText, Mail } from "lucide-react";

export function HeroSection() {
  const { personalInfo } = portfolioData;
  const { resolvedTheme } = useTheme();
  const mounted = useMounted();
  const [isDesktop, setIsDesktop] = React.useState(true);

  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const githubUrl = personalInfo.socials.find((s) => s.icon === "github")?.url;
  const linkedinUrl = personalInfo.socials.find((s) => s.icon === "linkedin")?.url;

  const coreStack = [
    { name: "Next.js", icon: Icons.nextjs },
    { name: "React", icon: Icons.react },
    { name: "TypeScript", icon: Icons.typeScript },
    { name: "MySQL", icon: Icons.mysql },
    { name: "Express.js", icon: Icons.express },
    { name: "Python", icon: Icons.python },
  ];

  const CORE_STACK_ITEMS_PER_ROW = 5;
  const coreStackRows = Array.from(
    { length: Math.ceil(coreStack.length / CORE_STACK_ITEMS_PER_ROW) },
    (_, i) => coreStack.slice(i * CORE_STACK_ITEMS_PER_ROW, i * CORE_STACK_ITEMS_PER_ROW + CORE_STACK_ITEMS_PER_ROW)
  );

  const particleColor = mounted && resolvedTheme === "dark" ? "#a0a0a8" : "#737373";

  return (
    <section
      id="about"
      className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-center items-center overflow-hidden pt-8 pb-14 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20"
    >
      {/* Background Particles Canvas */}
      <Particles
        className="absolute inset-0 -z-10"
        quantity={60}
        ease={80}
        color={particleColor}
        refresh={mounted}
      />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-5 sm:gap-6 lg:gap-4">
        {/* Top Hero Grid: Copy & Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Left Column: Intro Copy & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left gap-5 sm:gap-6">
            {/* Main Headline with React Bits TechText */}
            <BlurFade delay={0.12} className="w-full">
              <div className="w-full lg:-ml-6 lg:w-[calc(100%+1.5rem)] h-[108px] sm:h-[132px] lg:h-[170px] relative">
                <TechText
                  text={"I build modern web\napplications."}
                  fontWeight={800}
                  fontSize={58}
                  letterSpacing={-0.03}
                  align={isDesktop ? "left" : "center"}
                  paddingX={isDesktop ? 24 : 8}
                  paddingY={isDesktop ? 20 : 12}
                  reveal="letter"
                  dashLength={4}
                  dashGap={2}
                  specks={15}
                  intro="none"
                  introDuration={2}
                  clickKick={true}
                  draggable={true}
                  guides={false}
                  color="currentColor"
                  accentColor="currentColor"
                  className="text-foreground"
                />
              </div>
            </BlurFade>

            {/* Short Bio / Value Proposition */}
            <BlurFade delay={0.18}>
              <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
                {personalInfo.shortBio}
              </p>
            </BlurFade>

            {/* Primary Call to Actions */}
            <BlurFade delay={0.24}>
              <div
                data-tour="hero-ctas"
                className="flex flex-nowrap sm:flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3"
              >
                <Link
                  href="#projects"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "gap-2 font-medium px-4 sm:px-6 whitespace-nowrap shadow-sm hover:shadow transition-all"
                  )}
                >
                  <span>Explore Projects</span>
                  <ArrowUpRight className="size-4" />
                </Link>

                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "gap-2 font-medium px-4 sm:px-6 whitespace-nowrap hover:bg-accent transition-all cursor-pointer"
                  )}
                >
                  <FileText className="size-4" />
                  <span>Download CV</span>
                </a>
              </div>
            </BlurFade>

            {/* Direct Social Links with Underlines */}
            <BlurFade delay={0.28}>
              <div
                data-tour="hero-socials"
                className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-1 text-sm font-medium text-muted-foreground"
              >
                {githubUrl && (
                  <a
                    data-tour="social-github"
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs underline underline-offset-4 decoration-muted-foreground/40 hover:decoration-foreground"
                    aria-label="GitHub Profile"
                  >
                    <Icons.gitHub className="size-4 shrink-0 transition-transform group-hover:scale-105" />
                    <span>GitHub</span>
                    <ArrowUpRight className="size-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                )}

                {linkedinUrl && (
                  <a
                    data-tour="social-linkedin"
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs underline underline-offset-4 decoration-muted-foreground/40 hover:decoration-foreground"
                    aria-label="LinkedIn Profile"
                  >
                    <Icons.linkedIn className="size-4 shrink-0 transition-transform group-hover:scale-105" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="size-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                )}

                <a
                  data-tour="social-email"
                  href={`mailto:${personalInfo.email}`}
                  className="group inline-flex items-center gap-1.5 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs underline underline-offset-4 decoration-muted-foreground/40 hover:decoration-foreground"
                  aria-label="Send an Email"
                >
                  <Mail className="size-4 shrink-0 transition-transform group-hover:scale-105" />
                  <span>Email</span>
                  <ArrowUpRight className="size-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              </div>
            </BlurFade>
          </div>

          {/* Right Column: Rectangular Portrait with React Bits TiltedCard & CircularText Overlay */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <BlurFade delay={0.16} className="w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[340px]">
              {/* React Bits 3D Tilted Card Container */}
              <TiltedCard
                rotateAmplitude={8}
                scaleOnHover={1.02}
                className="w-full"
              >
                {/* Clean Rectangular Portrait Frame (rounded-2xl) */}
                <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-border/60 bg-muted/40 shadow-sm">
                  <Image
                    src="/self-portrait.jpg"
                    alt={personalInfo.name}
                    fill
                    priority
                    sizes="(max-width: 640px) 300px, 340px"
                    className="object-cover object-top transition-transform duration-500 ease-out"
                  />

                  {/* Subtle Lighting Gradient for Legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />

                  {/* React Bits CircularText Rotating Badge (Overlay above image, top-left) */}
                  <div className="absolute top-3.5 left-3.5 z-20 pointer-events-auto">
                    <CircularText
                      text="SOFTWARE DEVELOPER • OPEN FOR WORK • "
                      spinDuration={18}
                      radius={38}
                      fontSize={7}
                      onHover="speedUp"
                      className="text-white/95"
                    >
                      {/* Minimalist Center Core Disc (no shiny emoji/icon) */}
                      <div className="size-7 rounded-full bg-black/60 backdrop-blur-md border border-white/25 shadow-inner flex items-center justify-center">
                        <div className="size-1.5 rounded-full bg-white/80" />
                      </div>
                    </CircularText>
                  </div>

                  {/* Outlined Name Overlay: "Kyle" */}
                  <div className="absolute bottom-3 left-4 z-20 pointer-events-none select-none">
                    <span
                      className="text-5xl sm:text-6xl font-black tracking-tight font-sans"
                      style={{
                        WebkitTextStroke: "1.5px rgba(255, 255, 255, 0.95)",
                        color: "transparent",
                        filter: "drop-shadow(0 2px 8px rgba(0, 0, 0, 0.7))",
                      }}
                    >
                      Kyle
                    </span>
                  </div>
                </div>
              </TiltedCard>
            </BlurFade>
          </div>
        </div>

        {/* Bottom Metadata Section: Reordered on Mobile/Tablet so Name & Based In sit directly under the Portrait */}
        <BlurFade delay={0.32} className="w-full">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            {/* Left Column: Core Stack (Centered & Balanced on Mobile/Tablet, Two-Row Left-Aligned on Desktop) */}
            <div className="lg:col-span-7 w-full max-w-md mx-auto lg:max-w-none lg:mx-0 border-t border-border/60 lg:border-border pt-5 lg:pt-3.5 flex flex-col lg:flex-row items-center lg:items-start gap-3.5 lg:gap-6">
              <span
                data-tour="hero-stack"
                className="text-[11px] font-mono tracking-widest text-muted-foreground uppercase font-semibold lg:pt-0.5 shrink-0"
              >
                Core Stack
              </span>

              {/* Mobile & Tablet: Single Centered Wrapping Row (3+3 on phones, 1 row on tablets) */}
              <div className="flex lg:hidden flex-wrap items-center justify-center gap-x-5 gap-y-2.5">
                {coreStack.map((tech) => (
                  <div
                    key={tech.name}
                    className="group inline-flex items-center gap-2 text-sm font-medium text-foreground/90 hover:text-foreground transition-colors cursor-default"
                  >
                    <tech.icon className="size-4.5 shrink-0 transition-transform duration-200 group-hover:scale-110 drop-shadow-2xs" />
                    <span className="tracking-tight">{tech.name}</span>
                  </div>
                ))}
              </div>

              {/* Desktop: Original Two-Row Left-Aligned Layout */}
              <div className="hidden lg:flex flex-col gap-2.5">
                {coreStackRows.map((row, rowIndex) => (
                  <div key={rowIndex} className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    {row.map((tech) => (
                      <div
                        key={tech.name}
                        className="group inline-flex items-center gap-2 text-sm font-medium text-foreground/90 hover:text-foreground transition-colors cursor-default"
                      >
                        <tech.icon className="size-4.5 shrink-0 transition-transform duration-200 group-hover:scale-110 drop-shadow-2xs" />
                        <span className="tracking-tight">{tech.name}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Directly Under the Portrait on Mobile/Tablet (No Top Border), Desktop Keeps Separate Divider */}
            <div className="order-first lg:order-none lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[340px] lg:border-t lg:border-border pt-0 lg:pt-3.5 flex items-center justify-between lg:justify-start gap-6 sm:gap-10 lg:gap-12">
                <div data-tour="hero-name" className="flex flex-col gap-0.5">
                  <span className="text-[11px] font-mono tracking-widest text-muted-foreground uppercase font-semibold">
                    Name
                  </span>
                  <span className="text-sm font-semibold text-foreground tracking-tight whitespace-nowrap">
                    {personalInfo.name}
                  </span>
                </div>

                <div className="flex flex-col gap-0.5">
                  <span className="text-[11px] font-mono tracking-widest text-muted-foreground uppercase font-semibold">
                    Based In
                  </span>
                  <span className="text-sm font-semibold text-foreground tracking-tight whitespace-nowrap">
                    {personalInfo.location}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
