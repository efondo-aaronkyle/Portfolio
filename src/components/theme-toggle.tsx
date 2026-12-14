"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { AnimatedThemeToggler } from "@/components/magicui/animated-theme-toggler";
import { useSoundEffects } from "@/components/sound-provider";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const { play } = useSoundEffects();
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

  return (
    <AnimatedThemeToggler
      duration={650}
      data-sound="custom"
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      onThemeChange={(newTheme) => {
        play(newTheme === "light" ? "switchOn" : "switchOff");
        setTheme(newTheme);
      }}
      className={cn(
        "size-9 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors cursor-pointer border-0 outline-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4",
        className
      )}
      aria-label="Toggle theme"
    />
  );
}

export function AnimatedThemeTogglerNextThemesDemo() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <div className="flex justify-center p-6">
      <AnimatedThemeToggler
        theme={resolvedTheme === "dark" ? "dark" : "light"}
        onThemeChange={setTheme}
      />
    </div>
  );
}
