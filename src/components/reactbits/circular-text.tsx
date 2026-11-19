"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";

interface CircularTextProps {
  text: string;
  spinDuration?: number;
  onHover?: "speedUp" | "slowDown" | "pause" | "goReverse";
  className?: string;
  radius?: number;
  fontSize?: number;
  children?: React.ReactNode;
}

export function CircularText({
  text,
  spinDuration = 20,
  onHover = "speedUp",
  className,
  radius = 50,
  fontSize = 9,
  children,
}: CircularTextProps) {
  const mounted = useMounted();
  const letters = Array.from(text);
  const [duration, setDuration] = useState(spinDuration);
  const [direction, setDirection] = useState(1);

  const containerSize = (radius + fontSize + 4) * 2;

  const handleMouseEnter = () => {
    if (!onHover) return;
    switch (onHover) {
      case "speedUp":
        setDuration(spinDuration / 3);
        break;
      case "slowDown":
        setDuration(spinDuration * 2);
        break;
      case "pause":
        setDuration(0);
        break;
      case "goReverse":
        setDirection((prev) => -prev);
        break;
    }
  };

  const handleMouseLeave = () => {
    if (!onHover) return;
    setDuration(spinDuration);
  };

  if (!mounted) {
    return (
      <div
        className={cn("relative flex items-center justify-center select-none", className)}
        style={{ width: `${containerSize}px`, height: `${containerSize}px` }}
        suppressHydrationWarning
      >
        {children && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {children}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn("relative flex items-center justify-center select-none", className)}
      style={{ width: `${containerSize}px`, height: `${containerSize}px` }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      suppressHydrationWarning
    >
      <motion.div
        className="w-full h-full rounded-full relative"
        animate={{ rotate: direction * 360 }}
        transition={{
          duration: duration === 0 ? 0 : duration,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {letters.map((letter, i) => {
          const angle = Number(((360 / letters.length) * i).toFixed(4));
          const radian = (angle * Math.PI) / 180;
          const x = Number((radius * Math.cos(radian)).toFixed(4));
          const y = Number((radius * Math.sin(radian)).toFixed(4));

          return (
            <span
              key={i}
              className="absolute left-1/2 top-1/2 font-mono font-semibold uppercase tracking-widest origin-center text-current"
              style={{
                fontSize: `${fontSize}px`,
                transform: `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${Number((angle + 90).toFixed(4))}deg)`,
              }}
              suppressHydrationWarning
            >
              {letter}
            </span>
          );
        })}
      </motion.div>

      {/* Center slot (e.g. icon or badge center) */}
      {children && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {children}
        </div>
      )}
    </div>
  );
}

export default CircularText;
