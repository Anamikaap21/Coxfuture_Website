"use client";

import React, { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/utils";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0;

    if (isTouch || prefersReducedMotion()) {
      return;
    }

    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, [role="button"], input, select, textarea, [data-cursor="interactive"]'
      );
      setIsHovering(Boolean(interactive));
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX - 16}px, ${ringY - 16}px, 0)`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] hidden md:block"
      style={{ opacity: isVisible ? 1 : 0, transition: "opacity 200ms ease" }}
    >
      {/* Center 6px dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-[6px] w-[6px] rounded-full bg-[#F5F5F7] will-change-transform"
        style={{
          opacity: isHovering ? 0 : 1,
          transition: "opacity 150ms ease",
        }}
      />

      {/* Trailing 32px ring -> scales to 64px with gradient fill on interactive hover */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-8 w-8 rounded-full will-change-transform"
        style={{
          mixBlendMode: isHovering ? "difference" : "normal",
        }}
      >
        <div
          className="h-full w-full rounded-full transition-all duration-200 ease-out"
          style={{
            transform: isHovering ? "scale(2)" : "scale(1)",
            background: isHovering
              ? "linear-gradient(135deg, #7C3AED 0%, #3B82F6 50%, #06B6D4 100%)"
              : "transparent",
            border: isHovering
              ? "1px solid transparent"
              : "1.5px solid rgba(245, 245, 247, 0.55)",
            opacity: isHovering ? 0.9 : 1,
          }}
        />
      </div>
    </div>
  );
}
