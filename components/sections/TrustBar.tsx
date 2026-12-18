import React from "react";
import { clientLogos, trustStats } from "@/lib/constants";
import { AnimatedCounter } from "@/components/effects/AnimatedCounter";
import { Marquee } from "@/components/effects/Marquee";

export function TrustBar() {
  const reversedLogos = [...clientLogos].reverse();

  return (
    <section
      id="trust-bar"
      className="relative border-y border-white/[0.08] bg-[#12121A] py-14"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* 4 Key Counters */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {trustStats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center text-center"
            >
              <div className="font-heading text-3xl font-bold tracking-tight text-brand-gradient sm:text-4xl md:text-5xl">
                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                />
              </div>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.12em] text-[#9CA3AF] sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Two Opposite-Direction Client Logo Marquees */}
        <div className="mt-12 space-y-4">
          <Marquee direction="left" durationSeconds={28}>
            {clientLogos.map((brand) => (
              <div
                key={`row1-${brand}`}
                className="flex h-12 items-center gap-2.5 rounded-[12px] border border-white/[0.06] bg-[#0A0A0F]/60 px-6 text-sm font-semibold tracking-wide text-[#9CA3AF]/75 grayscale transition-all duration-300 hover:border-[#7C3AED]/40 hover:text-[#F5F5F7] hover:grayscale-0"
              >
                <span className="h-2 w-2 rounded-full bg-brand-gradient" />
                <span className="whitespace-nowrap font-heading">{brand}</span>
              </div>
            ))}
          </Marquee>

          <Marquee direction="right" durationSeconds={32}>
            {reversedLogos.map((brand) => (
              <div
                key={`row2-${brand}`}
                className="flex h-12 items-center gap-2.5 rounded-[12px] border border-white/[0.06] bg-[#0A0A0F]/60 px-6 text-sm font-semibold tracking-wide text-[#9CA3AF]/75 grayscale transition-all duration-300 hover:border-[#06B6D4]/40 hover:text-[#F5F5F7] hover:grayscale-0"
              >
                <span className="h-2 w-2 rounded-sm bg-brand-gradient" />
                <span className="whitespace-nowrap font-heading">{brand}</span>
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
