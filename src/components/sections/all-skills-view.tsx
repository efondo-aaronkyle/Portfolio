"use client";

import * as React from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { getTechIcon } from "@/components/sections/projects";
import {
  getTechDescription,
  getProjectsForTech,
} from "@/components/sections/skills";
import { SkillsHero } from "@/components/sections/skills-hero";
import { WiredStackNetwork } from "@/components/sections/wired-stack-network";
import { StackInPractice } from "@/components/sections/stack-in-practice";
import { CodingPrinciples } from "@/components/sections/coding-principles";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import {
  ArrowUp,
  ArrowUpRight,
  Layers,
  LayoutGrid,
  Network,
  Search,
  Sparkles,
  X,
} from "lucide-react";

type CategoryFilter =
  | "all"
  | "languages"
  | "frameworks"
  | "database"
  | "tools";

export const CATEGORY_LABELS: Record<string, string> = {
  languages: "Languages",
  frameworks: "Frameworks & Libraries",
  database: "Database",
  tools: "Tools & Platforms",
};

type ActiveTab = "wired" | "practice" | "directory";

export function AllSkillsView() {
  const { techStacks, projects } = portfolioData;
  const [activeTab, setActiveTab] = React.useState<ActiveTab>("wired");
  const [selectedCategory, setSelectedCategory] =
    React.useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [carouselApi, setCarouselApi] = React.useState<CarouselApi>();
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [slideCount, setSlideCount] = React.useState(0);

  // Filter skills based on category and search query
  const filteredSkills = React.useMemo(() => {
    return techStacks.filter((skill) => {
      // Category filter
      if (selectedCategory !== "all" && skill.category !== selectedCategory) {
        return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = skill.name.toLowerCase().includes(query);
        const categoryLabel = CATEGORY_LABELS[skill.category] || skill.category;
        const matchesCategory =
          skill.category.toLowerCase().includes(query) ||
          categoryLabel.toLowerCase().includes(query);
        const matchesLevel = skill.level.toLowerCase().includes(query);
        const description = getTechDescription(skill.name).toLowerCase();
        const matchesDesc = description.includes(query);
        return matchesName || matchesCategory || matchesLevel || matchesDesc;
      }

      return true;
    });
  }, [techStacks, selectedCategory, searchQuery]);

  // Counts for each category tab
  const categoryCounts = React.useMemo(() => {
    return {
      all: techStacks.length,
      languages: techStacks.filter((s) => s.category === "languages").length,
      frameworks: techStacks.filter((s) => s.category === "frameworks").length,
      database: techStacks.filter((s) => s.category === "database").length,
      tools: techStacks.filter((s) => s.category === "tools").length,
    };
  }, [techStacks]);

  // Group into 4-card slides for Mobile & Tablet Carousel (1x4 on phones, 2x2 on tablets)
  const skillSlides = React.useMemo(() => {
    const perSlide = 4;
    const pages: (typeof filteredSkills)[] = [];
    for (let i = 0; i < filteredSkills.length; i += perSlide) {
      pages.push(filteredSkills.slice(i, i + perSlide));
    }
    return pages;
  }, [filteredSkills]);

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
  }, [carouselApi, selectedCategory, searchQuery, activeTab]);

  const renderSkillCard = (skill: (typeof techStacks)[number]) => {
    const matchedProjects = getProjectsForTech(skill.name, projects);
    const count = matchedProjects.length;
    const description = getTechDescription(skill.name).trim();
    const normalizedDesc = description.endsWith(".") ? description : `${description}.`;

    return (
      <div className="h-full rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm p-4 sm:p-5 hover:border-border transition-all shadow-xs hover:shadow-md flex flex-col gap-3 group">
        {/* Top Identity Row */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="size-8 flex items-center justify-center text-foreground transition-transform duration-200 shrink-0 group-hover:scale-110 [&_svg]:size-7">
            {getTechIcon(skill.name)}
          </div>

          <div className="min-w-0 flex flex-col justify-center">
            <h3 className="text-sm sm:text-base font-bold text-foreground tracking-tight leading-tight group-hover:text-primary transition-colors truncate">
              {skill.name}
            </h3>
            <span className="text-[11px] font-mono text-muted-foreground leading-none mt-0.5">
              {CATEGORY_LABELS[skill.category] || skill.category}
            </span>
          </div>
        </div>

        {/* Developer Description Note with Integrated Projects */}
        <p className="text-xs text-muted-foreground leading-relaxed text-justify">
          {normalizedDesc}
          {count > 0 && (
            <>
              {" "}I used it in{" "}
              {matchedProjects.map((proj, i) => (
                <React.Fragment key={proj.id}>
                  {i > 0 &&
                    (i === matchedProjects.length - 1
                      ? matchedProjects.length === 2
                        ? " and "
                        : ", and "
                      : ", ")}
                  <Link
                    href={`/projects?id=${proj.id}#${proj.id}`}
                    className="font-medium text-foreground hover:text-primary underline underline-offset-2 decoration-border/60 hover:decoration-primary transition-colors inline-flex items-center gap-0.5"
                  >
                    <span>{proj.title}</span>
                    <ArrowUpRight className="size-2.5 text-primary/70 inline" />
                  </Link>
                </React.Fragment>
              ))}
              .
            </>
          )}
        </p>
      </div>
    );
  };

  return (
    <div className="w-full flex-1 flex flex-col">
      {/* Top Split Interactive Hero Showcase Section */}
      <SkillsHero />

      {/* Main Technical Showcase Section */}
      <section
        id="skills-inventory"
        className="py-12 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto w-full flex-1 flex flex-col scroll-mt-20"
      >
        {/* Dynamic Section Header based on active tab */}
        <BlurFade delay={0.05}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-8">
            <div className="flex flex-col gap-1.5 sm:gap-2 max-w-2xl">
              {activeTab === "wired" ? (
                <>
                  <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase">
                    <span>FEATURED SKILLS</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
                    How my skills connect to real projects.
                  </h2>
                </>
              ) : activeTab === "practice" ? (
                <>
                  <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase">
                    <span>IN ACTION</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
                    Turning code into finished products.
                  </h2>
                </>
              ) : (
                <>
                  <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase">
                    <span>FULL DIRECTORY</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
                    Browse All Skills & Technologies
                  </h2>
                </>
              )}
            </div>

            {/* View Switcher Tabs */}
            <div className="inline-flex items-center p-1 rounded-xl bg-muted/60 border border-border/60 self-start md:self-end shrink-0 max-w-full overflow-x-auto">
              {/* Tab 1: Connected Skills */}
              <button
                type="button"
                onClick={() => setActiveTab("wired")}
                className={cn(
                  "inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium whitespace-nowrap transition-all cursor-pointer select-none",
                  activeTab === "wired"
                    ? "bg-background text-foreground shadow-xs font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Network className="size-3.5 text-primary shrink-0" />
                <span>Connected Skills</span>
              </button>

              {/* Tab 2: In Action */}
              <button
                type="button"
                onClick={() => setActiveTab("practice")}
                className={cn(
                  "inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium whitespace-nowrap transition-all cursor-pointer select-none",
                  activeTab === "practice"
                    ? "bg-background text-foreground shadow-xs font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Sparkles className="size-3.5 text-primary shrink-0" />
                <span>In Action</span>
              </button>

              {/* Tab 3: All Skills */}
              <button
                type="button"
                onClick={() => setActiveTab("directory")}
                className={cn(
                  "inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium whitespace-nowrap transition-all cursor-pointer select-none",
                  activeTab === "directory"
                    ? "bg-background text-foreground shadow-xs font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <LayoutGrid className="size-3.5 text-primary shrink-0" />
                <span>All Skills</span>
              </button>
            </div>
          </div>
        </BlurFade>

        {/* TAB 1: Wired Stack Network (Image 1) */}
        {activeTab === "wired" && (
          <BlurFade delay={0.1}>
            <WiredStackNetwork />
          </BlurFade>
        )}

        {/* TAB 2: In Practice Showcase (Image 3-5) */}
        {activeTab === "practice" && (
          <BlurFade delay={0.1}>
            <StackInPractice />
          </BlurFade>
        )}

        {/* TAB 3: Searchable Skills & Technologies Directory */}
        {activeTab === "directory" && (
          <div className="flex flex-col gap-6">
            {/* Filter Tabs and Search Bar */}
            <BlurFade delay={0.1}>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                {/* Category Chips */}
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  {(
                    [
                      { id: "all", label: "All" },
                      { id: "languages", label: "Languages" },
                      { id: "frameworks", label: "Frameworks & Libraries" },
                      { id: "database", label: "Database" },
                      { id: "tools", label: "Tools & Platforms" },
                    ] as const
                  ).map((tab) => {
                    const isSelected = selectedCategory === tab.id;
                    const count = categoryCounts[tab.id];

                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setSelectedCategory(tab.id)}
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
                    placeholder="Search technologies, tools, or notes..."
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

            {/* Skills Cards: Paginated Carousel on Mobile & Tablet (< lg), 3-Column Grid on Desktop (lg+) */}
            {filteredSkills.length === 0 ? (
              <BlurFade delay={0.2}>
                <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-dashed border-border/70 bg-card/40 my-8">
                  <Layers className="size-10 text-muted-foreground/60 mb-3" />
                  <h3 className="text-base font-semibold text-foreground mb-1">
                    No matching technologies found
                  </h3>
                  <p className="text-xs text-muted-foreground max-w-sm mb-4">
                    We couldn&apos;t find any tool matching &quot;{searchQuery}&quot;. Try
                    searching for another technology or reset the filter.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("all");
                    }}
                  >
                    Reset filters
                  </Button>
                </div>
              </BlurFade>
            ) : (
              <>
                {/* Mobile & Tablet Carousel (< 1024px): 4 cards per slide (1x4 phones, 2x2 tablets) */}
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
                      {skillSlides.map((slide, slideIdx) => (
                        <CarouselItem
                          key={slideIdx}
                          className="pl-4 sm:pl-5 basis-full"
                        >
                          <div className="py-1 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                            {slide.map((skill) => (
                              <div key={skill.name} className="h-full">
                                {renderSkillCard(skill)}
                              </div>
                            ))}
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

                  {/* Indicator dots under the Carousel */}
                  {slideCount > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-5">
                      {Array.from({ length: slideCount }).map((_, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => carouselApi?.scrollTo(index)}
                          aria-label={`Go to skills page ${index + 1}`}
                          className={cn(
                            "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                            currentSlide === index
                              ? "w-6 bg-primary shadow-xs shadow-primary/30"
                              : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                          )}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Desktop 3-Column Grid (>= 1024px) */}
                <div className="hidden lg:grid lg:grid-cols-3 gap-5">
                  {filteredSkills.map((skill, index) => (
                    <BlurFade key={skill.name} delay={0.05 + (index % 12) * 0.02} className="h-full">
                      {renderSkillCard(skill)}
                    </BlurFade>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* Core Coding Principles Section (Present across Connected Skills, In Action, and All Skills) */}
        <BlurFade delay={0.15}>
          <div className="mt-16 sm:mt-20">
            <CodingPrinciples />
          </div>
        </BlurFade>

        {/* Bottom Navigation Row */}
        <BlurFade delay={0.25}>
          <div className="pt-6 flex items-center justify-between gap-4 text-xs font-mono text-muted-foreground">
            {/* Back to top */}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors cursor-pointer group"
              aria-label="Scroll back to top of skills directory"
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

export default AllSkillsView;
