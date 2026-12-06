"use client";

import * as React from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";
import { MagicPointerIcon } from "@/components/magicui/pointer";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";
import { RotateCcw, X } from "lucide-react";

type TooltipPlacement = "bottom-right" | "bottom-left" | "top-right" | "top-left";

interface TourStep {
  id: string;
  selector: string;
  /** Optional sequence of sub-targets to sweep across smoothly during the step */
  sweepSelectors?: string[];
  message: string;
  placement: TooltipPlacement;
  /** Offset ratio (0..1) inside the target's bounding rect where the cursor tip lands */
  anchorX: number;
  anchorY: number;
  /** Duration to hold after typing completes (ms) */
  holdMs?: number;
}

const TOUR_STEPS: TourStep[] = [
  {
    id: "hero-name",
    selector: '[data-tour="hero-name"]',
    message: "Hi! I'm Kyle, welcome to my portfolio!",
    placement: "bottom-right",
    anchorX: 0.25,
    anchorY: 0.78,
    holdMs: 2200,
  },
  {
    id: "hero-ctas",
    selector: '[data-tour="hero-ctas"]',
    message: "Explore my featured projects or grab a copy of my CV.",
    placement: "bottom-right",
    anchorX: 0.5,
    anchorY: 1.08,
    holdMs: 2100,
  },
  {
    id: "hero-socials",
    selector: '[data-tour="social-github"]',
    sweepSelectors: [
      '[data-tour="social-github"]',
      '[data-tour="social-linkedin"]',
      '[data-tour="social-email"]',
    ],
    message: "Here are my social links.",
    placement: "bottom-right",
    anchorX: 0.55,
    anchorY: 1.0,
    holdMs: 2200,
  },
  {
    id: "hero-stack",
    selector: '[data-tour="hero-stack"]',
    message: "The main technologies I use to build my projects.",
    placement: "bottom-right",
    anchorX: 0.5,
    anchorY: 1.4,
    holdMs: 2100,
  },
  {
    id: "nav-projects",
    selector: '[data-tour="nav-projects"]',
    message: "Check out the projects and web apps I've built.",
    placement: "bottom-right",
    anchorX: 0.5,
    anchorY: 1.05,
    holdMs: 2100,
  },
  {
    id: "nav-skills",
    selector: '[data-tour="nav-skills"]',
    message: "See the tools, languages, and frameworks I work with.",
    placement: "bottom-right",
    anchorX: 0.5,
    anchorY: 1.05,
    holdMs: 2100,
  },
  {
    id: "nav-certifications",
    selector: '[data-tour="nav-certifications"]',
    message: "40+ verified credentials from Cisco, DataCamp & HackerRank.",
    placement: "bottom-right",
    anchorX: 0.5,
    anchorY: 1.05,
    holdMs: 2200,
  },
  {
    id: "nav-actions",
    selector: '[data-tour="nav-actions"]',
    message: "Switch themes or grab my CV whenever you'd like.",
    placement: "bottom-left",
    anchorX: 0.45,
    anchorY: 1.05,
    holdMs: 2300,
  },
];

const PLACEMENT_CLASSES: Record<TooltipPlacement, string> = {
  "bottom-right": "left-3.5 top-3.5 rounded-2xl rounded-tl-[4px]",
  "bottom-left": "right-5 top-4 rounded-2xl rounded-tr-[4px]",
  "top-right": "left-3.5 bottom-3.5 rounded-2xl rounded-bl-[4px]",
  "top-left": "right-5 bottom-4 rounded-2xl rounded-br-[4px]",
};

export function HomepageGuideTour() {
  const mounted = useMounted();

  const [phase, setPhase] = React.useState<"idle" | "running" | "done" | "dismissed">("idle");
  const [stepIndex, setStepIndex] = React.useState(0);
  const [isTalking, setIsTalking] = React.useState(false);
  const [pulseKey, setPulseKey] = React.useState(0);

  // Physics-driven spring coordinates for natural human-like cursor gliding
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 185, damping: 25, mass: 0.6 });
  const springY = useSpring(rawY, { stiffness: 185, damping: 25, mass: 0.6 });

  const activeTargetRef = React.useRef<HTMLElement | null>(null);
  const activeSelectorRef = React.useRef<string | null>(null);

  const clearActiveTarget = React.useCallback(() => {
    if (activeTargetRef.current) {
      activeTargetRef.current.removeAttribute("data-tour-active");
      activeTargetRef.current = null;
    }
    activeSelectorRef.current = null;
  }, []);

  const positionCursorForSelector = React.useCallback(
    (selector: string, anchorX: number, anchorY: number, instant = false) => {
      const el = document.querySelector<HTMLElement>(selector);
      if (!el) return false;

      if (activeTargetRef.current && activeTargetRef.current !== el) {
        activeTargetRef.current.removeAttribute("data-tour-active");
      }
      el.setAttribute("data-tour-active", "true");
      activeTargetRef.current = el;
      activeSelectorRef.current = selector;

      const rect = el.getBoundingClientRect();
      const targetX = Math.max(
        16,
        Math.min(window.innerWidth - 16, rect.left + rect.width * anchorX)
      );
      const targetY = rect.top + rect.height * anchorY;

      if (instant) {
        rawX.jump(targetX);
        rawY.jump(targetY);
        springX.jump(targetX);
        springY.jump(targetY);
      } else {
        rawX.set(targetX);
        rawY.set(targetY);
      }
      return true;
    },
    [rawX, rawY, springX, springY]
  );

  const positionCursorForStep = React.useCallback(
    (step: TourStep, instant = false) => {
      const selector = step.sweepSelectors?.[0] ?? step.selector;
      return positionCursorForSelector(selector, step.anchorX, step.anchorY, instant);
    },
    [positionCursorForSelector]
  );

  // Auto-start once on desktop after initial hero entrance settles
  React.useEffect(() => {
    if (!mounted) return;

    const reducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const isDesktop = window.innerWidth >= 1024;

    if (reducedMotion || !isDesktop) return;

    const timer = window.setTimeout(() => {
      const first = TOUR_STEPS[0];
      if (positionCursorForStep(first, true)) {
        // Start slightly offset right beside the first target so it glides cleanly into place
        const startX = rawX.get() - 28;
        const startY = rawY.get() + 20;
        rawX.jump(startX);
        rawY.jump(startY);
        springX.jump(startX);
        springY.jump(startY);
        setStepIndex(0);
        setPhase("running");
        window.requestAnimationFrame(() => {
          positionCursorForStep(first, false);
        });
      }
    }, 1150);

    return () => window.clearTimeout(timer);
  }, [mounted, positionCursorForStep, rawX, rawY, springX, springY]);

  // Step choreography: glide (compact pill) -> unfold & smooth opacity reveal -> hold -> tuck -> advance
  React.useEffect(() => {
    if (phase !== "running") return;

    const currentStep = TOUR_STEPS[stepIndex];
    if (!currentStep) {
      clearActiveTarget();
      const doneTimer = window.setTimeout(() => setPhase("done"), 0);
      return () => window.clearTimeout(doneTimer);
    }

    positionCursorForStep(currentStep, false);

    const sweepTimers: number[] = [];

    // Schedule smooth left-to-right hover sweep across sub-targets (e.g. GitHub -> LinkedIn -> Email)
    if (currentStep.sweepSelectors && currentStep.sweepSelectors.length > 1) {
      const sweepStepMs = 820;
      currentStep.sweepSelectors.slice(1).forEach((sel, idx) => {
        const timerId = window.setTimeout(() => {
          positionCursorForSelector(sel, currentStep.anchorX, currentStep.anchorY, false);
        }, 850 + idx * sweepStepMs);
        sweepTimers.push(timerId);
      });
    }

    const revealMs = currentStep.message.length * 28 + 220;
    const holdMs = currentStep.holdMs ?? 2100;

    let tuckTimer: number | undefined;
    let nextTimer: number | undefined;

    const openTimer = window.setTimeout(() => {
      setIsTalking(true);
      setPulseKey((k) => k + 1);

      tuckTimer = window.setTimeout(() => {
        setIsTalking(false);

        nextTimer = window.setTimeout(() => {
          if (stepIndex + 1 < TOUR_STEPS.length) {
            setStepIndex((i) => i + 1);
          } else {
            clearActiveTarget();
            setPhase("done");
          }
        }, 420);
      }, revealMs + holdMs);
    }, 320);

    return () => {
      window.clearTimeout(openTimer);
      sweepTimers.forEach((id) => window.clearTimeout(id));
      if (tuckTimer) window.clearTimeout(tuckTimer);
      if (nextTimer) window.clearTimeout(nextTimer);
    };
  }, [phase, stepIndex, positionCursorForStep, positionCursorForSelector, clearActiveTarget]);

  // Keep cursor pinned 1:1 to its target during scroll, and handle Escape / resize
  React.useEffect(() => {
    if (phase !== "running") return;

    const stopTour = () => {
      clearActiveTarget();
      setPhase("done");
    };

    const syncCurrentTarget = () => {
      const currentStep = TOUR_STEPS[stepIndex];
      if (!currentStep) return;
      const selector = activeSelectorRef.current ?? currentStep.selector;
      positionCursorForSelector(selector, currentStep.anchorX, currentStep.anchorY, true);
    };

    const handleScroll = () => {
      syncCurrentTarget();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        stopTour();
      }
    };

    const handleResize = () => {
      if (window.innerWidth < 1024) {
        stopTour();
      } else {
        syncCurrentTarget();
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [phase, stepIndex, clearActiveTarget, positionCursorForSelector]);

  // Clean up highlight attribute on unmount
  React.useEffect(() => {
    return () => clearActiveTarget();
  }, [clearActiveTarget]);

  const handleReplay = () => {
    const startNow = () => {
      const first = TOUR_STEPS[0];
      if (!first) return;
      if (positionCursorForStep(first, true)) {
        const startX = rawX.get() - 28;
        const startY = rawY.get() + 20;
        rawX.jump(startX);
        rawY.jump(startY);
        springX.jump(startX);
        springY.jump(startY);
        setIsTalking(false);
        setStepIndex(0);
        setPhase("running");
        window.requestAnimationFrame(() => {
          positionCursorForStep(first, false);
        });
      }
    };

    if (window.scrollY > 60) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.setTimeout(startNow, 520);
    } else {
      startNow();
    }
  };

  if (!mounted) return null;

  const currentStep = TOUR_STEPS[stepIndex] ?? TOUR_STEPS[0];

  return (
    <>
      {/* Guided Magic UI Pointer + Attached Tooltip Card */}
      <AnimatePresence>
        {phase === "running" && (
          <motion.div
            key="guided-cursor"
            aria-live="polite"
            className={cn(
              "pointer-events-none fixed top-0 left-0 hidden lg:block will-change-transform",
              currentStep.id.startsWith("nav-") ? "z-[60]" : "z-30"
            )}
            style={{
              x: springX,
              y: springY,
            }}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.75 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative">
              {/* Subtle sonar ring on arrival */}
              <motion.span
                key={pulseKey}
                aria-hidden="true"
                initial={{ scale: 0.4, opacity: 0.55 }}
                animate={{ scale: 2.2, opacity: 0 }}
                transition={{ duration: 0.65, ease: "easeOut" }}
                className="absolute -left-2 -top-2 size-4 rounded-full border border-foreground/60"
              />

              {/* Magic UI Directional Pointer Icon */}
              <div className="-translate-x-1 -translate-y-1">
                <MagicPointerIcon />
              </div>

              {/* Studio Monochrome Tooltip Bubble */}
              <div
                className={cn(
                  "absolute w-max px-3.5 py-2 bg-primary text-primary-foreground shadow-[0_16px_36px_-10px_rgba(0,0,0,0.45)] ring-1 ring-border/25 overflow-hidden",
                  PLACEMENT_CLASSES[currentStep.placement]
                )}
              >
                {/* Header: Name */}
                <div>
                  <span
                    className={cn(
                      "text-[10.5px] font-mono font-semibold tracking-tight transition-opacity duration-300",
                      isTalking ? "opacity-60" : "opacity-90"
                    )}
                  >
                    Kyle
                  </span>
                </div>

                {/* Synchronized Smooth Expand & Shrink (Width + Height + Opacity together) */}
                <AnimatePresence mode="wait">
                  {isTalking && (
                    <motion.div
                      key={currentStep.id}
                      initial={{ opacity: 0, width: 0, height: 0 }}
                      animate={{
                        opacity: 1,
                        width: "auto",
                        height: "auto",
                        transition: {
                          width: { duration: 0.34, ease: [0.2, 0.8, 0.2, 1] },
                          height: { duration: 0.34, ease: [0.2, 0.8, 0.2, 1] },
                          opacity: { duration: 0.24, ease: "easeOut" },
                        },
                      }}
                      exit={{
                        opacity: 0,
                        width: 0,
                        height: 0,
                        transition: {
                          width: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
                          height: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
                          opacity: { duration: 0.32, ease: "easeInOut" },
                        },
                      }}
                      className="overflow-hidden"
                    >
                      <p className="w-max max-w-[236px] pt-0.5 pb-0.5 text-[12.5px] font-medium leading-snug tracking-tight">
                        {Array.from(currentStep.message).map((ch, idx) => (
                          <motion.span
                            key={`${currentStep.id}-${idx}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{
                              duration: 0.2,
                              delay: idx * 0.028,
                              ease: "easeOut",
                            }}
                          >
                            {ch}
                          </motion.span>
                        ))}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Floating Replay Pill (Only shown after tour finishes) */}
      <AnimatePresence>
        {phase === "done" && (
          <motion.div
            key="tour-replay-pill"
            data-tour-control="true"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 hidden lg:flex items-center gap-1 p-1 rounded-full border border-border bg-popover/90 text-popover-foreground backdrop-blur-md shadow-[0_12px_30px_-10px_rgba(0,0,0,0.35)] font-mono"
          >
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 pl-3 pr-2.5 py-1 rounded-full text-[11.5px] text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
            >
              <RotateCcw className="size-3" />
              <span>take the tour again</span>
            </button>
            <button
              type="button"
              onClick={() => setPhase("dismissed")}
              className="inline-flex items-center justify-center size-6 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
              aria-label="Dismiss tour prompt"
            >
              <X className="size-3" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
