"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: React.ReactNode;
  direction?: "left" | "right";
  durationSeconds?: number;
  className?: string;
  fadeEdges?: boolean;
}

export function Marquee({
  children,
  direction = "left",
  durationSeconds = 32,
  className,
  fadeEdges = true,
}: MarqueeProps) {
  const animClass =
    direction === "left" ? "animate-marquee-left" : "animate-marquee-right";

  return (
    <div
      className={cn(
        "marquee-container relative flex overflow-hidden select-none",
        fadeEdges && "mask-edge-fade",
        className
      )}
      style={{ "--marquee-duration": `${durationSeconds}s` } as React.CSSProperties}
    >
      <div className={cn("flex shrink-0 items-center gap-6 pr-6", animClass)}>
        {children}
      </div>
      <div
        aria-hidden="true"
        className={cn("flex shrink-0 items-center gap-6 pr-6", animClass)}
      >
        {children}
      </div>
    </div>
  );
}
