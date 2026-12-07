"use client";

import * as React from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  type AnimationPlaybackControls,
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
  /** Optional mobile/tablet (<1024px) horizontal anchor ratio */
  mobileAnchorX?: number;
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
    anchorX: 0.12,
    anchorY: 1.18,
    holdMs: 2200,
  },
  {
    id: "hero-ctas",
    selector: '[data-tour="hero-ctas"]',
    message: "Explore my featured projects or grab a copy of my CV.",
    placement: "bottom-right",
    anchorX: 0.5,
    mobileAnchorX: 0.28,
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
    mobileAnchorX: 0.0,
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

function getStepsForViewport(): TourStep[] {
  if (typeof window !== "undefined" && window.innerWidth < 1024) {
    return TOUR_STEPS.filter((step) => !step.id.startsWith("nav-"));
  }
  return TOUR_STEPS;
}

export function HomepageGuideTour() {
  const mounted = useMounted();

  const [phase, setPhase] = React.useState<"idle" | "running" | "done" | "dismissed">("idle");
  const [activeSteps, setActiveSteps] = React.useState<TourStep[]>(TOUR_STEPS);
  const [stepIndex, setStepIndex] = React.useState(0);
  const [showTooltip, setShowTooltip] = React.useState(false);
  const [isTalking, setIsTalking] = React.useState(false);
  const [pulseKey, setPulseKey] = React.useState(0);
  const [resolvedPlacement, setResolvedPlacement] =
    React.useState<TooltipPlacement>("bottom-right");

  // Direct motion values animated via motion/react animate() for reliable gliding & 1:1 scroll pinning
  const cursorX = useMotionValue(-32);
  const cursorY = useMotionValue(-32);
  const xAnimRef = React.useRef<AnimationPlaybackControls | null>(null);
  const yAnimRef = React.useRef<AnimationPlaybackControls | null>(null);
  const isEdgeGlidingRef = React.useRef(false);

  const activeTargetRef = React.useRef<HTMLElement | null>(null);
  const activeSelectorRef = React.useRef<string | null>(null);

  const stopAnimations = React.useCallback(() => {
    xAnimRef.current?.stop();
    yAnimRef.current?.stop();
    xAnimRef.current = null;
    yAnimRef.current = null;
  }, []);

  const clearActiveTarget = React.useCallback(() => {
    if (activeTargetRef.current) {
      activeTargetRef.current.removeAttribute("data-tour-active");
      activeTargetRef.current = null;
    }
    activeSelectorRef.current = null;
  }, []);

  const getTargetCoords = React.useCallback(
    (selector: string, anchorX: number, anchorY: number) => {
      const el = document.querySelector<HTMLElement>(selector);
      if (!el) return null;
      const rect = el.getBoundingClientRect();
      const targetX = Math.max(
        16,
        Math.min(window.innerWidth - 16, rect.left + rect.width * anchorX)
      );
      const targetY = rect.top + rect.height * anchorY;
      return { el, targetX, targetY };
    },
    []
  );

  const highlightSelector = React.useCallback((selector: string) => {
    const el = document.querySelector<HTMLElement>(selector);
    if (!el) return;
    if (activeTargetRef.current && activeTargetRef.current !== el) {
      activeTargetRef.current.removeAttribute("data-tour-active");
    }
    el.setAttribute("data-tour-active", "true");
    activeTargetRef.current = el;
    activeSelectorRef.current = selector;
  }, []);

  const resolvePlacement = React.useCallback(
    (preferred: TooltipPlacement, targetX: number, targetY: number): TooltipPlacement => {
      if (window.innerWidth >= 1024) {
        return preferred;
      }

      const horizontal =
        targetX > window.innerWidth - 220 && targetX > window.innerWidth * 0.48
          ? "left"
          : "right";
      const vertical = targetY > window.innerHeight - 135 ? "top" : "bottom";
      return `${vertical}-${horizontal}` as TooltipPlacement;
    },
    []
  );

  const ensureElementInView = React.useCallback((selector: string): number => {
    if (window.innerWidth >= 1024) return 0;

    const el = document.querySelector<HTMLElement>(selector);
    if (!el) return 0;

    const rect = el.getBoundingClientRect();
    const topSafe = 76;
    const bottomSafe = window.innerHeight - 110;

    if (rect.top >= topSafe && rect.bottom <= bottomSafe) {
      return 0;
    }

    const desiredTop = Math.max(topSafe + 24, window.innerHeight * 0.38);
    const targetScrollY = Math.max(0, window.scrollY + rect.top - desiredTop);
    if (Math.abs(targetScrollY - window.scrollY) < 16) {
      return 0;
    }

    window.scrollTo({ top: targetScrollY, behavior: "smooth" });
    return 480;
  }, []);

  const positionCursorForSelector = React.useCallback(
    (
      selector: string,
      anchorX: number,
      anchorY: number,
      options?: {
        instant?: boolean;
        duration?: number;
        highlight?: boolean;
        preferredPlacement?: TooltipPlacement;
      }
    ) => {
      const coords = getTargetCoords(selector, anchorX, anchorY);
      if (!coords) return false;

      if (options?.highlight ?? true) {
        highlightSelector(selector);
      } else {
        activeSelectorRef.current = selector;
      }

      if (options?.preferredPlacement) {
        setResolvedPlacement(
          resolvePlacement(options.preferredPlacement, coords.targetX, coords.targetY)
        );
      }

      stopAnimations();

      if (options?.instant) {
        cursorX.set(coords.targetX);
        cursorY.set(coords.targetY);
      } else {
        const duration = options?.duration ?? 0.85;
        const ease = [0.22, 1, 0.36, 1] as const;
        xAnimRef.current = animate(cursorX, coords.targetX, { duration, ease });
        yAnimRef.current = animate(cursorY, coords.targetY, { duration, ease });
      }
      return true;
    },
    [cursorX, cursorY, getTargetCoords, highlightSelector, resolvePlacement, stopAnimations]
  );

  const getStepAnchorX = React.useCallback((step: TourStep) => {
    if (typeof window !== "undefined" && window.innerWidth < 1024 && step.mobileAnchorX !== undefined) {
      return step.mobileAnchorX;
    }
    return step.anchorX;
  }, []);

  const positionCursorForStep = React.useCallback(
    (
      step: TourStep,
      options?: { instant?: boolean; duration?: number; highlight?: boolean }
    ) => {
      const selector = step.sweepSelectors?.[0] ?? step.selector;
      return positionCursorForSelector(selector, getStepAnchorX(step), step.anchorY, {
        ...options,
        preferredPlacement: step.placement,
      });
    },
    [getStepAnchorX, positionCursorForSelector]
  );

  const beginTour = React.useCallback(() => {
    const steps = getStepsForViewport();
    const first = steps[0];
    if (!first) return;
    const coords = getTargetCoords(first.selector, getStepAnchorX(first), first.anchorY);
    if (!coords) return;

    stopAnimations();
    clearActiveTarget();

    // Place bare cursor off-screen at the top-left corner (no tooltip yet)
    cursorX.set(-32);
    cursorY.set(-32);

    isEdgeGlidingRef.current = true;
    setActiveSteps(steps);
    setResolvedPlacement(first.placement);
    setShowTooltip(false);
    setIsTalking(false);
    setPulseKey(0);
    setStepIndex(0);
    setPhase("running");
  }, [clearActiveTarget, cursorX, cursorY, getStepAnchorX, getTargetCoords, stopAnimations]);

  // Auto-start once after initial hero entrance settles (skip navbar steps on mobile/tablet)
  React.useEffect(() => {
    if (!mounted) return;

    const reducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    if (reducedMotion) return;

    const timer = window.setTimeout(() => {
      beginTour();
    }, 1150);

    return () => window.clearTimeout(timer);
  }, [mounted, beginTour]);

  // Step choreography: glide -> tooltip -> unfold & smooth opacity reveal -> hold -> tuck -> advance
  React.useEffect(() => {
    if (phase !== "running") return;

    const currentStep = activeSteps[stepIndex];
    if (!currentStep) {
      clearActiveTarget();
      const doneTimer = window.setTimeout(() => setPhase("done"), 0);
      return () => window.clearTimeout(doneTimer);
    }

    const sweepTimers: number[] = [];
    let scrollTimer: number | undefined;
    let raf1: number | undefined;
    let raf2: number | undefined;
    let tooltipTimer: number | undefined;
    let openTimer: number | undefined;
    let tuckTimer: number | undefined;
    let nextTimer: number | undefined;
    let outroGlideTimer: number | undefined;
    let outroDoneTimer: number | undefined;

    const revealMs = currentStep.message.length * 28 + 220;
    const holdMs = currentStep.holdMs ?? 2100;
    const isInitialEntrance = stepIndex === 0;

    const startTalking = (triggerPulse: boolean) => {
      setIsTalking(true);
      if (triggerPulse) {
        setPulseKey((k) => k + 1);
      }

      tuckTimer = window.setTimeout(() => {
        setIsTalking(false);

        nextTimer = window.setTimeout(() => {
          if (stepIndex + 1 < activeSteps.length) {
            setStepIndex((i) => i + 1);
          } else {
            // Outro: hide tooltip first, then glide bare cursor off-screen to top-right
            clearActiveTarget();
            setShowTooltip(false);
            isEdgeGlidingRef.current = true;

            outroGlideTimer = window.setTimeout(() => {
              const exitSeconds = 0.95;
              const ease = [0.22, 1, 0.36, 1] as const;
              stopAnimations();
              xAnimRef.current = animate(cursorX, window.innerWidth + 32, {
                duration: exitSeconds,
                ease,
              });
              yAnimRef.current = animate(cursorY, -32, {
                duration: exitSeconds,
                ease,
              });

              outroDoneTimer = window.setTimeout(() => {
                isEdgeGlidingRef.current = false;
                setPhase("done");
              }, exitSeconds * 1000 + 20);
            }, 260);
          }
        }, 420);
      }, revealMs + holdMs);
    };

    const firstSelector = currentStep.sweepSelectors?.[0] ?? currentStep.selector;
    const scrollWaitMs = !currentStep.id.startsWith("nav-")
      ? ensureElementInView(firstSelector)
      : 0;

    const runStep = () => {
      if (isInitialEntrance) {
        // Beat 1: Start bare cursor off-screen at top-left, then glide smoothly across to Name
        const coords = getTargetCoords(
          currentStep.selector,
          getStepAnchorX(currentStep),
          currentStep.anchorY
        );
        if (coords) {
          stopAnimations();
          isEdgeGlidingRef.current = true;
          cursorX.set(-32);
          cursorY.set(-32);

          raf1 = window.requestAnimationFrame(() => {
            raf2 = window.requestAnimationFrame(() => {
              const glideSeconds = 1.55;
              positionCursorForStep(currentStep, {
                duration: glideSeconds,
                highlight: false,
              });

              // Beat 2: Upon arriving at Name, highlight it and reveal the compact tooltip
              tooltipTimer = window.setTimeout(() => {
                isEdgeGlidingRef.current = false;
                highlightSelector(currentStep.selector);
                setShowTooltip(true);
                setPulseKey((k) => k + 1);

                // Beat 3: Expand tooltip and reveal the welcome message
                openTimer = window.setTimeout(() => startTalking(false), 260);
              }, glideSeconds * 1000 + 20);
            });
          });
        }
      } else {
        isEdgeGlidingRef.current = false;
        positionCursorForStep(currentStep, { duration: 0.85 });

        // Schedule smooth left-to-right hover sweep across sub-targets (e.g. GitHub -> LinkedIn -> Email)
        if (currentStep.sweepSelectors && currentStep.sweepSelectors.length > 1) {
          const sweepStepMs = 920;
          currentStep.sweepSelectors.slice(1).forEach((sel, idx) => {
            const timerId = window.setTimeout(() => {
              positionCursorForSelector(sel, getStepAnchorX(currentStep), currentStep.anchorY, {
                duration: 0.62,
                preferredPlacement: currentStep.placement,
              });
            }, 1050 + idx * sweepStepMs);
            sweepTimers.push(timerId);
          });
        }

        openTimer = window.setTimeout(() => startTalking(true), 580);
      }
    };

    if (scrollWaitMs > 0) {
      isEdgeGlidingRef.current = true;
      scrollTimer = window.setTimeout(runStep, scrollWaitMs);
    } else {
      runStep();
    }

    return () => {
      if (scrollTimer) window.clearTimeout(scrollTimer);
      if (raf1 !== undefined) window.cancelAnimationFrame(raf1);
      if (raf2 !== undefined) window.cancelAnimationFrame(raf2);
      if (tooltipTimer) window.clearTimeout(tooltipTimer);
      if (openTimer) window.clearTimeout(openTimer);
      sweepTimers.forEach((id) => window.clearTimeout(id));
      if (tuckTimer) window.clearTimeout(tuckTimer);
      if (nextTimer) window.clearTimeout(nextTimer);
      if (outroGlideTimer) window.clearTimeout(outroGlideTimer);
      if (outroDoneTimer) window.clearTimeout(outroDoneTimer);
    };
  }, [
    phase,
    activeSteps,
    stepIndex,
    cursorX,
    cursorY,
    ensureElementInView,
    getStepAnchorX,
    getTargetCoords,
    highlightSelector,
    positionCursorForStep,
    positionCursorForSelector,
    clearActiveTarget,
    stopAnimations,
  ]);

  // Keep cursor pinned 1:1 to its target during scroll, and handle Escape / resize
  React.useEffect(() => {
    if (phase !== "running") return;

    const stopTour = () => {
      stopAnimations();
      clearActiveTarget();
      setShowTooltip(false);
      setPhase("done");
    };

    const syncCurrentTarget = () => {
      if (isEdgeGlidingRef.current) return;
      const currentStep = activeSteps[stepIndex];
      if (!currentStep) return;
      const selector = activeSelectorRef.current ?? currentStep.selector;
      positionCursorForSelector(selector, getStepAnchorX(currentStep), currentStep.anchorY, {
        instant: true,
        preferredPlacement: currentStep.placement,
      });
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
      const currentStep = activeSteps[stepIndex];
      if (window.innerWidth < 1024 && currentStep?.id.startsWith("nav-")) {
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
  }, [
    phase,
    activeSteps,
    stepIndex,
    clearActiveTarget,
    getStepAnchorX,
    positionCursorForSelector,
    stopAnimations,
  ]);

  // Clean up highlight attribute and active animations on unmount
  React.useEffect(() => {
    return () => {
      stopAnimations();
      clearActiveTarget();
    };
  }, [clearActiveTarget, stopAnimations]);

  const handleReplay = () => {
    if (window.scrollY > 60) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.setTimeout(beginTour, 520);
    } else {
      beginTour();
    }
  };

  if (!mounted) return null;

  const currentStep = activeSteps[stepIndex] ?? activeSteps[0] ?? TOUR_STEPS[0];

  return (
    <>
      {/* Guided Magic UI Pointer + Attached Tooltip Card */}
      <AnimatePresence>
        {phase === "running" && (
          <motion.div
            key="guided-cursor"
            aria-live="polite"
            className={cn(
              "pointer-events-none fixed top-0 left-0 will-change-transform",
              currentStep.id.startsWith("nav-") ? "z-[60]" : "z-30"
            )}
            style={{
              x: cursorX,
              y: cursorY,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.75 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <div className="relative">
              {/* Subtle sonar ring on arrival */}
              {pulseKey > 0 && (
                <motion.span
                  key={pulseKey}
                  aria-hidden="true"
                  initial={{ scale: 0.4, opacity: 0.55 }}
                  animate={{ scale: 2.2, opacity: 0 }}
                  transition={{ duration: 0.65, ease: "easeOut" }}
                  className="absolute -left-2 -top-2 size-4 rounded-full border border-foreground/60"
                />
              )}

              {/* Magic UI Directional Pointer Icon */}
              <div className="-translate-x-1 -translate-y-1">
                <MagicPointerIcon />
              </div>

              {/* Studio Monochrome Tooltip Bubble (appears after cursor lands on Name) */}
              <AnimatePresence>
                {showTooltip && (
                  <motion.div
                    key="tour-tooltip-shell"
                    initial={{ opacity: 0, scale: 0.86, y: 4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.88, y: 2 }}
                    transition={{ duration: 0.24, ease: [0.2, 0.8, 0.2, 1] }}
                    className={cn(
                      "absolute w-max px-3.5 py-2 bg-primary text-primary-foreground shadow-[0_16px_36px_-10px_rgba(0,0,0,0.45)] ring-1 ring-border/25 overflow-hidden",
                      PLACEMENT_CLASSES[resolvedPlacement]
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
                          <p className="w-max max-w-[205px] sm:max-w-[236px] pt-0.5 pb-0.5 text-[12.5px] font-medium leading-snug tracking-tight">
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
                  </motion.div>
                )}
              </AnimatePresence>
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
            className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 p-1 rounded-full border border-border bg-popover/90 text-popover-foreground backdrop-blur-md shadow-[0_12px_30px_-10px_rgba(0,0,0,0.35)] font-mono"
          >
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 pl-3 pr-2.5 py-1 rounded-full text-[11.5px] whitespace-nowrap text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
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
