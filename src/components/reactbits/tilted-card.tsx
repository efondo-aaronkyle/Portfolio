"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

interface TiltedCardProps {
  children?: React.ReactNode;
  captionText?: string;
  className?: string;
  rotateAmplitude?: number;
  scaleOnHover?: number;
  showTooltip?: boolean;
}

export function TiltedCard({
  children,
  captionText,
  className,
  rotateAmplitude = 12,
  scaleOnHover = 1.02,
  showTooltip = false,
}: TiltedCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 200 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(springY, [-0.5, 0.5], [rotateAmplitude, -rotateAmplitude]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-rotateAmplitude, rotateAmplitude]);

  const updateTiltFromPoint = (clientX: number, clientY: number) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (clientX - rect.left) / rect.width - 0.5;
    const yPct = (clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const resetTilt = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    updateTiltFromPoint(e.clientX, e.clientY);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") return;
    updateTiltFromPoint(e.clientX, e.clientY);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={resetTilt}
      onPointerCancel={resetTilt}
      onPointerLeave={resetTilt}
      className={cn("relative [perspective:1000px] cursor-pointer", className)}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{ scale: scaleOnHover }}
        whileTap={{ scale: 0.985 }}
        transition={{ duration: 0.2 }}
        className="relative w-full h-full"
      >
        {children}

        {/* 3D Floating Caption / Name Holder */}
        {captionText && (
          <motion.div
            style={{ transform: "translateZ(30px)" }}
            className="absolute bottom-4 inset-x-4 pointer-events-none rounded-xl border border-border/70 bg-background/80 backdrop-blur-md px-3.5 py-2 shadow-lg flex items-center justify-between"
          >
            <span className="text-xs font-mono font-semibold tracking-wider text-foreground uppercase">
              {captionText}
            </span>
            {showTooltip && (
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
            )}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

export default TiltedCard;
