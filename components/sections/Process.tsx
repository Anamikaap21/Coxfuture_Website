"use client";

import React, { useEffect, useRef } from "react";
import { Code2, Compass, PenTool, Rocket } from "lucide-react";
import { processSteps } from "@/lib/constants";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";

const iconMap = {
  Compass,
  PenTool,
  Code2,
  Rocket,
};

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<SVGLineElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const steps = el.querySelectorAll(".process-step");
      gsap.fromTo(
        steps,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.18,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 78%",
            once: true,
          },
        }
      );

      if (lineRef.current) {
        const lineLength = lineRef.current.getTotalLength();
        gsap.set(lineRef.current, {
          strokeDasharray: `${lineLength}`,
          strokeDashoffset: lineLength,
        });

        gsap.to(lineRef.current, {
          strokeDashoffset: 0,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 76%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative bg-[#0D0D14] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Our Blueprint"
          title="How We"
          highlight="Work"
          subtitle="A battle-tested 4-step sprint framework designed for speed, clarity, and zero surprises."
        />

        <div className="relative">
          {/* Connecting Dashed SVG Line on Desktop */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute left-[12%] right-[12%] top-12 hidden h-6 w-[76%] lg:block"
            viewBox="0 0 900 24"
            preserveAspectRatio="none"
          >
            <line
              x1="0"
              y1="12"
              x2="900"
              y2="12"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="2"
              strokeDasharray="8 8"
            />
            <line
              ref={lineRef}
              x1="0"
              y1="12"
              x2="900"
              y2="12"
              stroke="url(#processGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="processGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7C3AED" />
                <stop offset="50%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
            </defs>
          </svg>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => {
              const Icon = iconMap[step.icon];
              return (
                <div
                  key={step.number}
                  className="process-step relative rounded-[16px] border border-white/[0.08] bg-[#12121A] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-[0_16px_40px_rgba(124,58,237,0.16)]"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-[12px] bg-brand-gradient text-white shadow-[0_8px_20px_rgba(124,58,237,0.35)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className="font-heading text-4xl font-bold tracking-tight text-transparent"
                      style={{
                        WebkitTextStroke: "1.5px rgba(124, 58, 237, 0.7)",
                      }}
                    >
                      {step.number}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-[#F5F5F7]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
