"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeftRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function BeforeAfter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sliderPos, setSliderPos] = useState(52);
  const [dragging, setDragging] = useState(false);

  const updatePosition = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(96, Math.max(4, raw)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Visual Upgrade"
          title="See the"
          highlight="Transformation"
          subtitle="Drag the divider to compare an outdated brochure site against a Coxfuture conversion engine."
        />

        <div className="mx-auto max-w-5xl">
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            role="slider"
            aria-label="Before and after website redesign comparison"
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(sliderPos)}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") setSliderPos((p) => Math.max(4, p - 4));
              if (e.key === "ArrowRight") setSliderPos((p) => Math.min(96, p + 4));
            }}
            className="relative aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden rounded-[16px] border border-white/[0.1] bg-[#12121A] shadow-[0_24px_64px_rgba(0,0,0,0.6)] touch-none"
          >
            {/* After Layer (Right / Full Base) */}
            <div className="absolute inset-0">
              <Image
                src="/images/after-website.svg"
                alt="After redesign with Coxfuture Technology"
                fill
                className="object-cover pointer-events-none"
              />
            </div>

            {/* Before Layer (Left Clipped) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <Image
                src="/images/before-website.svg"
                alt="Before redesign legacy website"
                fill
                className="object-cover pointer-events-none"
              />
            </div>

            {/* Corner Labels */}
            <span className="pointer-events-none absolute left-4 top-4 z-20 rounded-full border border-red-500/40 bg-red-500/20 px-3.5 py-1 text-xs font-semibold text-red-200 backdrop-blur-md">
              Before
            </span>
            <span className="pointer-events-none absolute right-4 top-4 z-20 rounded-full border border-emerald-500/40 bg-emerald-500/20 px-3.5 py-1 text-xs font-semibold text-emerald-200 backdrop-blur-md">
              After
            </span>

            {/* Vertical Divider & Handle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 top-0 z-20 w-[2px] bg-brand-gradient shadow-[0_0_16px_rgba(6,182,212,0.8)]"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white/80 bg-brand-gradient text-white shadow-[0_8px_24px_rgba(124,58,237,0.65)]">
                <ArrowLeftRight className="h-5 w-5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
