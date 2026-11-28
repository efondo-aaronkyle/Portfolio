"use client";

import * as React from "react";
import { MagicCard } from "@/components/magicui/magic-card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

// Core Coding Principles & Engineering Practices
export const CORE_PRACTICES = [
  {
    title: "DRY Principle",
    description:
      "Focusing on 'Don't Repeat Yourself' by building reusable components and utility functions instead of duplicating code. This keeps projects neat, prevents bugs, and makes future updates effortless.",
  },
  {
    title: "KISS Principle",
    description:
      "Keeping it short and simple by choosing straightforward, easy-to-read solutions over complicated ones. Simple code is faster to test, easier to fix, and effortless for any team to maintain.",
  },
  {
    title: "Single Responsibility",
    description:
      "Giving every piece of code one dedicated task to do so each part has one clear job. When each component and function stays focused, upgrading it won't accidentally break anything else.",
  },
  {
    title: "Code Readability",
    description:
      "Writing clear, self-explanatory code that reads like plain English with descriptive naming and consistent formatting, so any developer or teammate can understand what it does right away.",
  },
  {
    title: "Separation of Concerns",
    description:
      "Organizing systems in clean layers by keeping UI presentation, business rules, and database logic stored in separate sections. This prevents clutter and keeps the codebase ready to scale.",
  },
  {
    title: "Automated Testing & Deployments",
    description:
      "Running automatic checks to catch mistakes before code goes live, then publishing updates smoothly without taking websites down or causing disruptions.",
  },
];

export function CodingPrinciples() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
    api.on("reInit", () => {
      setCount(api.scrollSnapList().length);
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <section className="relative w-full" aria-label="Coding Principles">
      {/* Exact Header from earlier - completely untouched */}
      <div className="flex flex-col gap-3 mb-6 sm:mb-8">
        <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-primary uppercase">
          <span>Coding Principles</span>
        </div>
        <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          How I write clean, reliable code.
        </h3>
      </div>

      {/* Shadcn / ReUI Carousel with Responsive 3-Column Basis */}
      <div className="relative px-0 sm:px-12">
        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
          }}
          className="w-full"
        >
          <CarouselContent className="items-stretch">
            {CORE_PRACTICES.map((practice, index) => (
              <CarouselItem
                key={index}
                className="basis-full sm:basis-1/2 lg:basis-1/3 flex"
              >
                <div className="p-1 w-full h-full">
                  <MagicCard
                    gradientSize={260}
                    className="h-full p-5 rounded-2xl flex flex-col justify-between gap-3 border border-border/60 bg-card/50 backdrop-blur-xs transition-all duration-300 hover:border-border/80 hover:shadow-xl hover:shadow-foreground/5 cursor-default"
                  >
                    <div className="flex flex-col gap-2.5">
                      <h4 className="text-base sm:text-[17px] xl:text-lg font-bold text-foreground tracking-tight sm:whitespace-nowrap">
                        {practice.title}
                      </h4>

                      <p className="text-xs sm:text-[13px] text-muted-foreground leading-relaxed text-justify">
                        {practice.description}
                      </p>
                    </div>
                  </MagicCard>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:inline-flex" />
          <CarouselNext className="hidden sm:inline-flex" />
        </Carousel>

        {/* Indicator dots under the Carousel */}
        {count > 1 && (
          <div className="flex items-center justify-center gap-2 mt-6">
            {Array.from({ length: count }).map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => api?.scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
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

export default CodingPrinciples;
