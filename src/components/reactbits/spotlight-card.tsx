"use client";

import React, { useRef, type ReactNode, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  className?: string;
  spotlightColor?: string;
  borderColor?: string;
}

export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "color-mix(in srgb, var(--foreground) 10%, transparent)",
  borderColor = "color-mix(in srgb, var(--foreground) 35%, transparent)",
  ...props
}: SpotlightCardProps) {
  const divRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;

    const rect = divRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    divRef.current.style.setProperty("--mouse-x", `${x}px`);
    divRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      className={cn(
        "group relative flex size-full flex-col overflow-hidden rounded-2xl border border-border/60 bg-card/50 backdrop-blur-xs p-5 transition-all duration-300 hover:border-border/80 hover:shadow-xl hover:shadow-foreground/5",
        className
      )}
      {...props}
    >
      {/* Dynamic Cursor Spotlight Surface */}
      <div
        suppressHydrationWarning
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(280px circle at var(--mouse-x, -280px) var(--mouse-y, -280px), ${spotlightColor}, transparent 80%)`,
        }}
      />

      {/* Dynamic 1px Border Follower Glow */}
      <div
        suppressHydrationWarning
        className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(280px circle at var(--mouse-x, -280px) var(--mouse-y, -280px), ${borderColor}, transparent 75%)`,
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          padding: "1px",
        }}
      />

      {/* Card Content */}
      <div className="relative z-10 flex size-full flex-col justify-between">
        {children}
      </div>
    </div>
  );
}

export default SpotlightCard;
