"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Volume2, VolumeX } from "lucide-react";
import { useSoundEffects } from "@/components/sound-provider";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";

interface SoundToggleProps {
  className?: string;
}

export function SoundToggle({ className }: SoundToggleProps) {
  const { isSoundEnabled, toggleSound } = useSoundEffects();
  const mounted = useMounted();

  if (!mounted) {
    return (
      <div
        className={cn(
          "size-9 rounded-full flex items-center justify-center",
          className
        )}
        aria-hidden="true"
      >
        <span className="size-4" />
      </div>
    );
  }

  const label = isSoundEnabled ? "Mute UI sounds" : "Enable UI sounds";

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <button
            type="button"
            data-sound="custom"
            onClick={toggleSound}
            aria-label={label}
            aria-pressed={isSoundEnabled}
            className={cn(
              "size-9 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors cursor-pointer border-0 outline-none focus-visible:ring-2 focus-visible:ring-ring",
              className
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isSoundEnabled ? (
                <motion.span
                  key="sound-on"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="inline-flex items-center justify-center"
                >
                  <Volume2 className="size-4" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="sound-off"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="inline-flex items-center justify-center"
                >
                  <VolumeX className="size-4" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
            <span className="sr-only">{label}</span>
          </button>
        }
      />
      <TooltipContent side="bottom" sideOffset={8} className="text-xs font-mono">
        {isSoundEnabled ? "Sound: On" : "Sound: Muted"}
      </TooltipContent>
    </Tooltip>
  );
}
