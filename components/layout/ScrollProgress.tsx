"use client";

import React, { useEffect, useRef } from "react";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[2px] bg-transparent"
    >
      <div
        ref={barRef}
        style={{ transformOrigin: "left center", transform: "scaleX(0)" }}
        className="h-full w-full bg-brand-gradient shadow-[0_0_12px_rgba(124,58,237,0.7)]"
      />
    </div>
  );
}
