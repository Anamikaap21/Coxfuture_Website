"use client";

import React, { useEffect, useRef, useState } from "react";
import { ensureGsapPlugins, gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
  decimals = 0,
  duration = 2,
  className,
}: AnimatedCounterProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState<string>(() =>
    decimals > 0 ? target.toFixed(decimals) : Math.round(target).toString()
  );

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      setDisplayValue(
        decimals > 0 ? target.toFixed(decimals) : Math.round(target).toString()
      );
      return;
    }

    ensureGsapPlugins();

    setDisplayValue(decimals > 0 ? (0).toFixed(decimals) : "0");

    const counter = { val: 0 };
    let tween: gsap.core.Tween | null = null;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 88%",
      once: true,
      onEnter: () => {
        tween = gsap.to(counter, {
          val: target,
          duration,
          ease: "power2.out",
          onUpdate: () => {
            setDisplayValue(
              decimals > 0
                ? counter.val.toFixed(decimals)
                : Math.round(counter.val).toString()
            );
          },
          onComplete: () => {
            setDisplayValue(
              decimals > 0 ? target.toFixed(decimals) : Math.round(target).toString()
            );
          },
        });
      },
    });

    return () => {
      trigger.kill();
      tween?.kill();
    };
  }, [target, decimals, duration]);

  return (
    <span ref={spanRef} className={className}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}
