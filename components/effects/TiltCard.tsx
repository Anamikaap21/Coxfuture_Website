"use client";

import React, { useRef, useState } from "react";
import { cn, prefersReducedMotion } from "@/lib/utils";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

export function TiltCard({
  children,
  className,
  maxTilt = 8,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)"
  );
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion() || !cardRef.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 2 * maxTilt;
    const rotateX = (0.5 - y) * 2 * maxTilt;

    setTransform(
      `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`
    );
    setGlowPos({ x: x * 100, y: y * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTransform(
      "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)"
    );
    setGlowPos((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform }}
      className={cn(
        "group relative rounded-[16px] border border-white/[0.08] bg-[#12121A] transition-[transform,box-shadow,border-color] duration-300 ease-out will-change-transform hover:border-[#7C3AED]/45 hover:shadow-[0_18px_40px_rgba(124,58,237,0.18)]",
        className
      )}
    >
      {/* Subtle radial spotlight following pointer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[16px] transition-opacity duration-300"
        style={{
          opacity: glowPos.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${glowPos.x}% ${glowPos.y}%, rgba(124, 58, 237, 0.14), rgba(6, 182, 212, 0.06) 45%, transparent 75%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
