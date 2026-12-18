"use client";

import React, { useEffect, useRef } from "react";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";
import { cn, prefersReducedMotion } from "@/lib/utils";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  badge,
  title,
  highlight,
  subtitle,
  align = "center",
  className,
}: SectionHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll(".heading-word");
      const sub = el.querySelector(".heading-sub");

      gsap.fromTo(
        words,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.055,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        }
      );

      if (sub) {
        gsap.fromTo(
          sub,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: 0.18,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const titleWords = title.split(" ");
  const highlightWords = highlight ? highlight.split(" ") : [];

  return (
    <div
      ref={containerRef}
      className={cn(
        "mb-12 md:mb-16",
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl text-left",
        className
      )}
    >
      {badge && (
        <div
          className={cn(
            "mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#06B6D4]",
            align === "center" && "mx-auto"
          )}
        >
          {badge}
        </div>
      )}

      <h2 className="font-heading text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl md:text-5xl">
        {titleWords.map((word, idx) => (
          <span
            key={`w-${idx}`}
            className="heading-word mr-[0.26em] inline-block"
          >
            {word}
          </span>
        ))}
        {highlightWords.map((word, idx) => (
          <span
            key={`h-${idx}`}
            className="heading-word text-brand-gradient mr-[0.26em] inline-block"
          >
            {word}
          </span>
        ))}
      </h2>

      {subtitle && (
        <p className="heading-sub mt-4 text-base text-[#9CA3AF] md:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
