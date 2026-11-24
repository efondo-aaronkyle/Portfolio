"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface InteractiveHoverButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string;
  href?: string;
}

export const InteractiveHoverButton = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  InteractiveHoverButtonProps
>(({ children, className, text, href, ...props }, ref) => {
  const content = text || children;
  const commonClassName = cn(
    "group bg-background relative inline-flex h-9 w-auto cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-border/80 px-5 text-center text-xs sm:text-sm font-medium tracking-tight shadow-xs transition-all hover:border-primary/60 hover:shadow-sm",
    className
  );

  const innerContent = (
    <>
      <div className="flex items-center justify-center gap-2">
        <div className="bg-primary size-1.5 rounded-full transition-all duration-300 group-hover:scale-[100]" />
        <span className="inline-block transition-all duration-300 group-hover:translate-x-12 group-hover:opacity-0 text-foreground">
          {content}
        </span>
      </div>
      <div className="text-primary-foreground absolute inset-0 z-10 flex size-full translate-x-12 items-center justify-center gap-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
        <span className="font-medium text-xs sm:text-sm">{content}</span>
        <ArrowRight className="size-3.5" />
      </div>
    </>
  );

  if (href) {
    return (
      <Link
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={commonClassName}
      >
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type="button"
      className={commonClassName}
      {...props}
    >
      {innerContent}
    </button>
  );
});

InteractiveHoverButton.displayName = "InteractiveHoverButton";
