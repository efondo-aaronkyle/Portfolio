"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { motion, type HTMLMotionProps } from "motion/react";

export interface TerminalProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
}

export function Terminal({ children, className, ...props }: TerminalProps) {
  return (
    <div
      className={cn(
        "w-full rounded-lg border border-border bg-secondary/90 dark:bg-[#121216]/95 p-2 sm:p-2.5 font-mono text-xs shadow-inner backdrop-blur-xs select-none",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export interface AnimatedSpanProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function AnimatedSpan({
  children,
  className,
  delay = 0,
  ...props
}: AnimatedSpanProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: delay / 1000 }}
      className={cn("flex items-center gap-1.5 font-mono min-w-0", className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export interface TerminalHeaderProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  className?: string;
}

export function TerminalHeader({
  title = "bash",
  className,
  ...props
}: TerminalHeaderProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between border-b border-border/40 pb-1.5 mb-1.5 text-[10px] text-muted-foreground",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-1">
        <span className="size-2 rounded-full bg-red-500/80" />
        <span className="size-2 rounded-full bg-yellow-500/80" />
        <span className="size-2 rounded-full bg-emerald-500/80" />
      </div>
      <span className="font-mono text-muted-foreground/70">{title}</span>
    </div>
  );
}
