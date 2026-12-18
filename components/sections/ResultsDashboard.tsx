"use client";

import React, { useEffect, useRef } from "react";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/effects/AnimatedCounter";

const BAR_DATA = [
  { month: "Jan", height: 28 },
  { month: "Feb", height: 40 },
  { month: "Mar", height: 52 },
  { month: "Apr", height: 64 },
  { month: "May", height: 78 },
  { month: "Jun", height: 94 },
];

export function ResultsDashboard() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const bars = el.querySelectorAll(".result-bar");
      gsap.fromTo(
        bars,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          transformOrigin: "bottom center",
          scrollTrigger: {
            trigger: el,
            start: "top 78%",
            once: true,
          },
        }
      );

      if (lineRef.current) {
        const length = lineRef.current.getTotalLength();
        gsap.set(lineRef.current, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        gsap.to(lineRef.current, {
          strokeDashoffset: 0,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 78%",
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
      className="relative bg-[#0D0D14] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Performance Telemetry"
          title="Numbers That"
          highlight="Speak"
          subtitle="We measure every engagement against traffic, leads, and real revenue return."
        />

        <div className="rounded-[20px] border border-white/[0.1] bg-[#12121A] p-6 shadow-[0_24px_64px_rgba(0,0,0,0.55)] sm:p-9">
          {/* 3 Top Stat Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="rounded-[14px] border border-white/[0.08] bg-[#0A0A0F] p-5">
              <p className="text-xs font-medium uppercase tracking-wider text-[#9CA3AF]">
                Organic &amp; Paid Traffic
              </p>
              <p className="mt-2 font-heading text-3xl font-bold text-brand-gradient sm:text-4xl">
                <AnimatedCounter target={300} prefix="+" suffix="%" /> Traffic
              </p>
            </div>

            <div className="rounded-[14px] border border-white/[0.08] bg-[#0A0A0F] p-5">
              <p className="text-xs font-medium uppercase tracking-wider text-[#9CA3AF]">
                Average Campaign Return
              </p>
              <p className="mt-2 font-heading text-3xl font-bold text-[#F5F5F7] sm:text-4xl">
                <AnimatedCounter target={5} suffix="x" /> ROI
              </p>
            </div>

            <div className="rounded-[14px] border border-white/[0.08] bg-[#0A0A0F] p-5">
              <p className="text-xs font-medium uppercase tracking-wider text-[#9CA3AF]">
                Landing Page Lift
              </p>
              <p className="mt-2 font-heading text-3xl font-bold text-[#06B6D4] sm:text-4xl">
                <AnimatedCounter target={2} suffix="x" /> Conversions
              </p>
            </div>
          </div>

          {/* Charts Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Bar Chart: Client Growth */}
            <div className="rounded-[16px] border border-white/[0.08] bg-[#0A0A0F] p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#F5F5F7]">
                    Client Growth
                  </h3>
                  <p className="text-xs text-[#9CA3AF]">
                    Month-over-month qualified revenue pipeline
                  </p>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-400">
                  +218% YoY
                </span>
              </div>

              <div className="flex h-52 items-end justify-between gap-3 border-b border-white/[0.08] pb-3 pt-4 sm:gap-5">
                {BAR_DATA.map((bar) => (
                  <div
                    key={bar.month}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                  >
                    <div className="flex h-full w-full items-end">
                      <div
                        className="result-bar w-full rounded-t-[8px] bg-brand-gradient shadow-[0_0_20px_rgba(124,58,237,0.3)]"
                        style={{ height: `${bar.height}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-[#9CA3AF]">
                      {bar.month}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Line Chart: Leads Generated */}
            <div className="rounded-[16px] border border-white/[0.08] bg-[#0A0A0F] p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#F5F5F7]">
                    Leads Generated
                  </h3>
                  <p className="text-xs text-[#9CA3AF]">
                    Verified inbound calls &amp; form submissions
                  </p>
                </div>
                <span className="rounded-full bg-[#7C3AED]/20 px-2.5 py-1 text-xs font-semibold text-[#06B6D4]">
                  Compounding
                </span>
              </div>

              <div className="h-52 w-full">
                <svg
                  viewBox="0 0 500 200"
                  className="h-full w-full overflow-visible"
                  aria-label="Leads generated growth trend chart"
                >
                  {/* Subtle grid lines */}
                  <line x1="0" y1="40" x2="500" y2="40" stroke="rgba(255,255,255,0.06)" />
                  <line x1="0" y1="95" x2="500" y2="95" stroke="rgba(255,255,255,0.06)" />
                  <line x1="0" y1="150" x2="500" y2="150" stroke="rgba(255,255,255,0.06)" />

                  <defs>
                    <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#7C3AED" />
                      <stop offset="50%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#06B6D4" />
                    </linearGradient>
                  </defs>

                  <path
                    ref={lineRef}
                    d="M 16 170 C 85 162, 120 132, 175 124 C 235 115, 275 82, 335 66 C 395 50, 435 28, 484 18"
                    fill="none"
                    stroke="url(#lineGrad)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />

                  <circle cx="175" cy="124" r="5" fill="#3B82F6" />
                  <circle cx="335" cy="66" r="5" fill="#06B6D4" />
                  <circle cx="484" cy="18" r="6" fill="#06B6D4" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
