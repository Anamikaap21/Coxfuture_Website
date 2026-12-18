"use client";

import React, { useEffect, useRef } from "react";
import { Headphones, ShieldCheck, TrendingUp, UserCheck, Zap } from "lucide-react";
import { whyChooseUs } from "@/lib/constants";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";

const iconMap = {
  Zap,
  Headphones,
  UserCheck,
  ShieldCheck,
  TrendingUp,
};

export function WhyChooseUs() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;

    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const cards = grid.querySelectorAll(".why-card");
      gsap.fromTo(
        cards,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: grid,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="The Coxfuture Advantage"
          title="Why Businesses Choose"
          highlight="Coxfuture"
          subtitle="Built for founders who want reliable engineering, accountable marketing, and zero agency fluff."
        />

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5"
        >
          {whyChooseUs.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <div
                key={item.title}
                className="why-card group relative rounded-[16px] border border-white/[0.08] bg-[#12121A] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#7C3AED]/45 hover:shadow-[0_18px_40px_rgba(124,58,237,0.18)]"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-[12px] bg-brand-gradient text-white shadow-[0_6px_20px_rgba(124,58,237,0.35)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-lg font-bold text-[#F5F5F7]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
