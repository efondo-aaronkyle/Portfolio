"use client";

import * as React from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useMounted } from "@/hooks/use-mounted";
import CardSwap, { Card, type CardSwapHandle } from "@/components/reactbits/card-swap";
import { getTechIcon } from "@/components/sections/projects";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Terminal } from "@/components/magicui/terminal";
import { TypingAnimation } from "@/components/magicui/typing-animation";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { ArrowDown, ArrowUpRight } from "lucide-react";

interface TechSpec {
  name: string;
  role: string;
}

interface TerminalStatus {
  command: string;
  output: string;
}

interface StackLayer {
  id: string;
  index: string;
  title: string;
  badge: string;
  specs: TechSpec[];
  terminal: TerminalStatus;
}

const STACK_LAYERS: StackLayer[] = [
  {
    id: "layer-frontend",
    index: "01",
    title: "Frontend Development",
    badge: "Frontend & UI",
    specs: [
      { name: "Next.js", role: "Fast Web Applications" },
      { name: "React", role: "Interactive User Interfaces" },
      { name: "TypeScript", role: "Reliable, Type-Safe Code" },
      { name: "Tailwind CSS", role: "Responsive Modern Styling" },
      { name: "Shadcn UI", role: "Pre-Built UI Components" },
      { name: "Magic UI", role: "Smooth Animated Effects" },
      { name: "reUI", role: "Dashboard & Layout Blocks" },
      { name: "React Bits", role: "Interactive Motion Effects" },
    ],
    terminal: {
      command: "next build --turbopack",
      output: "8 client modules compiled in 118ms (100% type-safe)",
    },
  },
  {
    id: "layer-backend",
    index: "02",
    title: "Backend & APIs",
    badge: "Backend & Security",
    specs: [
      { name: "Go (Golang)", role: "High-Speed Backend Services" },
      { name: "Node.js", role: "Server-Side JavaScript" },
      { name: "Express.js", role: "Web APIs & Route Handling" },
      { name: "WebAuthn", role: "Secure Passwordless Login" },
      { name: "Python", role: "Automation & Data Scripts" },
      { name: "Java", role: "Desktop Applications" },
      { name: "RESTful APIs", role: "Web Services Communication" },
      { name: "Flask", role: "Lightweight Python APIs" },
    ],
    terminal: {
      command: "go run ./cmd/api --port 8080",
      output: "Microservices healthy • 8 endpoints routed on :8080 (0.4ms)",
    },
  },
  {
    id: "layer-database",
    index: "03",
    title: "Database & Cloud Infrastructure",
    badge: "Databases & Cloud",
    specs: [
      { name: "MySQL", role: "Reliable Relational Storage" },
      { name: "Redis", role: "Ultra-Fast Data Caching" },
      { name: "SQLite", role: "Lightweight Local Database" },
      { name: "Docker", role: "App Containers & Environments" },
      { name: "AWS", role: "Cloud Hosting & File Storage" },
      { name: "Render", role: "Automated Web Deployment" },
    ],
    terminal: {
      command: "docker compose up -d db redis",
      output: "Redis cache warm • Relational schemas synced",
    },
  },
  {
    id: "layer-tools",
    index: "04",
    title: "Development Tools",
    badge: "Tools & Workflows",
    specs: [
      { name: "Git & GitHub", role: "Code Versioning & Teamwork" },
      { name: "GitHub Actions", role: "Automated Testing & Builds" },
      { name: "VS Code", role: "Primary Code Editor" },
      { name: "Postman", role: "API Testing & Verification" },
      { name: "Notion", role: "Project Planning & Notes" },
      { name: "SceneBuilder", role: "Drag-and-Drop UI Design" },
      { name: "Eclipse IDE", role: "Java Development Studio" },
      { name: "XAMPP", role: "Local Testing Environment" },
    ],
    terminal: {
      command: "gh workflow run ci.yml --branch main",
      output: "Automated CI pipeline passing • All tests green",
    },
  },
];

export function SkillsHero() {
  const [activeLayerIndex, setActiveLayerIndex] = React.useState(0);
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

  const handleSelectLayer = (idx: number) => {
    if (idx === activeLayerIndex) return;
    setActiveLayerIndex(idx);
    cardSwapRef.current?.goToIndex(idx);
  };

  const handleScrollToInventory = () => {
    const el = document.getElementById("skills-inventory");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="skills-hero"
      className="relative w-full pt-6 pb-12 sm:pt-8 sm:pb-16 border-b border-border/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb Navigation */}
        <BlurFade delay={0.05}>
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
            <span className="text-foreground font-medium">Skills</span>
          </nav>
        </BlurFade>

        {/* Hero Main Grid: Headline -> CardSwap -> Index on Mobile/Tablet; 2-Column Split on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-x-10 lg:gap-y-0 items-start relative z-20">
          {/* Block 1: Bold Editorial Headline */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
            <BlurFade delay={0.1}>
              <h1 className="text-3xl sm:text-5xl lg:text-5.5xl font-bold tracking-tight text-foreground leading-[1.08] mb-0 lg:mb-8">
                <span>Core Technologies,</span>
                <br />
                <span className="italic font-serif font-normal text-primary">
                  crafted for impact.
                </span>
              </h1>
            </BlurFade>
          </div>

          {/* Block 2: 3D Interactive CardStack (Directly under headline on Mobile/Tablet, Right Column on Desktop) */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2 relative flex items-stretch lg:self-stretch z-20">
            {/* 3D Interactive CardStack Container */}
            <div className="w-full flex-1 flex items-center justify-center h-[315px] sm:h-[450px] md:h-[510px] lg:h-auto lg:min-h-[560px] relative z-20">
              <CardSwap
                ref={cardSwapRef}
                theme={currentTheme}
                width={500}
                height={390}
                cardDistance={isMobile ? 24 : 46}
                verticalDistance={isMobile ? 22 : 36}
                depth={isMobile ? 48 : 68}
                skewAmount={4}
                visibleCards={isMobile ? 3 : 4}
                delay={4500}
                autoplay={false}
                pauseOnHover={true}
                draggable={true}
                onChange={(index) => setActiveLayerIndex(index)}
                className="w-full h-full cursor-pointer"
              >
                {STACK_LAYERS.map((layer, layerIdx) => (
                  <Card
                    key={layer.id}
                    className="p-3.5 sm:p-4 flex flex-col justify-between h-full border border-border/80 select-none shadow-2xl bg-card dark:bg-[#0C0C0F]"
                    style={{
                      background:
                        currentTheme === "dark"
                          ? "linear-gradient(180deg, #18181B 0%, #0C0C0F 100%)"
                          : "linear-gradient(180deg, #FFFFFF 0%, #F5F5F5 100%)",
                      backgroundColor:
                        currentTheme === "dark" ? "#0C0C0F" : "#FFFFFF",
                    }}
                  >
                    {/* Card Window Header */}
                    <div className="flex items-center justify-between border-b border-border/50 pb-2 mb-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="size-2.5 rounded-full bg-red-500/80 inline-block" />
                          <span className="size-2.5 rounded-full bg-yellow-500/80 inline-block" />
                          <span className="size-2.5 rounded-full bg-emerald-500/80 inline-block" />
                        </div>
                        <span className="text-xs font-mono font-medium text-foreground truncate ml-1">
                          {layer.title}
                        </span>
                      </div>

                      <Badge variant="outline" className="text-[10px] font-mono shrink-0">
                        {layer.badge}
                      </Badge>
                    </div>

                    {/* Card Body */}
                    <div className="flex-1 flex flex-col justify-center min-h-0">
                      {/* 8 Tech Spec Cards Grid (4 rows x 2 cols) */}
                      <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                        {layer.specs.map((spec) => (
                          <div
                            key={spec.name}
                            className="p-2 sm:p-2.5 rounded-xl border border-border/50 bg-background/70 flex items-center gap-2.5 shadow-2xs hover:border-primary/40 transition-colors"
                          >
                            <div className="size-6 flex items-center justify-center shrink-0 text-foreground [&_svg]:size-[19px]">
                              {getTechIcon(spec.name)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <span className="text-xs font-semibold text-foreground truncate block">
                                {spec.name}
                              </span>
                              <p className="text-[10px] text-muted-foreground truncate font-mono mt-0.5">
                                {spec.role}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Card Terminal Drawer: Magic UI Live Animated Output Bar */}
                    <div className="mt-2">
                      <Terminal className="p-2 sm:px-2.5 sm:py-2 bg-secondary/90 dark:bg-[#121216]/90 border border-border shadow-2xs">
                        <div className="flex flex-col gap-1 text-[10.5px]">
                          <div className="flex items-center gap-1.5 text-muted-foreground min-w-0">
                            <span className="text-primary font-bold select-none text-xs leading-none shrink-0">&gt;</span>
                            {activeLayerIndex === layerIdx ? (
                              <TypingAnimation
                                duration={20}
                                showCursor={false}
                                className="text-foreground/90 font-medium truncate font-mono text-[10.5px]"
                              >
                                {layer.terminal.command}
                              </TypingAnimation>
                            ) : (
                              <span className="text-foreground/90 font-medium truncate font-mono text-[10.5px]">
                                {layer.terminal.command}
                              </span>
                            )}
                            <span className="inline-block w-1.5 h-3 bg-primary/80 animate-pulse ml-0.5 shrink-0" />
                          </div>

                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0 text-xs">✓</span>
                            {activeLayerIndex === layerIdx ? (
                              <TypingAnimation
                                duration={15}
                                delay={350}
                                showCursor={false}
                                className="text-[10px] text-emerald-700 dark:text-emerald-300 font-medium truncate font-mono"
                              >
                                {layer.terminal.output}
                              </TypingAnimation>
                            ) : (
                              <span className="text-[10px] text-emerald-700 dark:text-emerald-300 font-medium truncate font-mono">
                                {layer.terminal.output}
                              </span>
                            )}
                          </div>
                        </div>
                      </Terminal>
                    </div>
                  </Card>
                ))}
              </CardSwap>
            </div>

            {/* Far Right Vertical Number Capsule Rail (Desktop only) */}
            <div className="hidden xl:flex flex-col items-center justify-center pl-4 select-none">
              <div className="rounded-full border border-border/70 bg-card/80 backdrop-blur-md p-1.5 shadow-xl flex flex-col items-center gap-1.5">
                {STACK_LAYERS.map((layer, dotIdx) => {
                  const isDotActive = dotIdx === activeLayerIndex;

                  return (
                    <Tooltip key={layer.id}>
                      <TooltipTrigger
                        render={
                          <button
                            type="button"
                            onClick={() => handleSelectLayer(dotIdx)}
                            className={cn(
                              "relative size-7 rounded-full flex items-center justify-center text-[10px] font-mono transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                              isDotActive
                                ? "text-primary-foreground font-bold"
                                : "text-muted-foreground/60 hover:text-foreground"
                            )}
                            aria-label={`Go to layer ${layer.index}: ${layer.title}`}
                          >
                            {isDotActive && (
                              <span className="absolute inset-0 rounded-full bg-primary" />
                            )}
                            <span className="relative z-10">{layer.index}</span>
                          </button>
                        }
                      />
                      <TooltipContent side="left" className="text-xs font-mono">
                        {layer.index}: {layer.title}
                      </TooltipContent>
                    </Tooltip>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Block 3: Interactive Numbered Layer Directory + Quick Jump (Below CardSwap on Mobile/Tablet, Left Col Row 2 on Desktop) */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 flex flex-col justify-between">
            <BlurFade delay={0.12}>
              <div className="border-t border-b border-border/50 divide-y divide-border/40">
                {STACK_LAYERS.map((layer, idx) => {
                  const isSelected = idx === activeLayerIndex;

                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => handleSelectLayer(idx)}
                      onMouseEnter={() => handleSelectLayer(idx)}
                      className={cn(
                        "w-full py-3 sm:py-3.5 lg:py-4 text-left flex items-center justify-between gap-3 transition-all duration-200 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm px-1",
                        isSelected
                          ? "text-primary"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                      aria-label={`Inspect ${layer.title}`}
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
                          {layer.index}
                        </span>
                        <span
                          className={cn(
                            "text-sm sm:text-base font-semibold tracking-tight truncate transition-colors",
                            isSelected
                              ? "text-foreground font-bold"
                              : "text-muted-foreground group-hover:text-foreground"
                          )}
                        >
                          {layer.title}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <Badge
                          variant={isSelected ? "default" : "outline"}
                          className="text-[10px] font-mono hidden sm:inline-flex"
                        >
                          {layer.badge}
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

              {/* Quick jump to complete inventory */}
              <div className="mt-6 lg:mt-8 pt-2">
                <button
                  type="button"
                  onClick={handleScrollToInventory}
                  className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors group cursor-pointer"
                >
                  <span>View all skills</span>
                  <ArrowDown className="size-3.5 transition-transform group-hover:translate-y-0.5" />
                </button>
              </div>
            </BlurFade>
          </div>
        </div>
      </div>
    </section>
  );
}
