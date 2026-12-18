"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies } from "@/lib/constants";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CaseStudies() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;

    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const cards = grid.querySelectorAll(".case-study-card");
      gsap.fromTo(
        cards,
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: grid,
            start: "top 84%",
            once: true,
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative bg-[#0D0D14] py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Proven Outcomes"
          title="Real Results, Real"
          highlight="Clients"
          subtitle="How we solve real growth bottlenecks for healthcare, D2C, and education brands."
        />

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-7 lg:grid-cols-3"
        >
          {caseStudies.map((cs) => (
            <article
              key={cs.slug}
              className="case-study-card group relative flex flex-col overflow-hidden rounded-[16px] border border-white/[0.08] bg-[#12121A] transition-all duration-300 hover:-translate-y-1 hover:border-[#7C3AED]/60 hover:shadow-[0_20px_48px_rgba(124,58,237,0.2)]"
            >
              {/* Mock Dashboard Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06] bg-[#0A0A0F]">
                <Image
                  src={cs.image}
                  alt={`${cs.client} results dashboard`}
                  width={800}
                  height={460}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-heading text-xl font-bold text-[#F5F5F7]">
                      {cs.client}
                    </h3>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-[#06B6D4]">
                      {cs.industry}
                    </span>
                  </div>

                  {/* Big Result Metric */}
                  <div className="mt-5 rounded-[12px] border border-white/[0.06] bg-[#0A0A0F]/80 p-4">
                    <p className="font-heading text-2xl font-bold text-brand-gradient sm:text-3xl">
                      {cs.result}
                    </p>
                    <p className="mt-1 text-xs text-[#9CA3AF]">{cs.resultSub}</p>
                  </div>

                  <div className="mt-5 space-y-3 text-sm">
                    <div>
                      <span className="font-semibold text-[#F5F5F7]">Challenge: </span>
                      <span className="text-[#9CA3AF]">{cs.challenge}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#F5F5F7]">Our Solution: </span>
                      <span className="text-[#9CA3AF]">{cs.solution}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/[0.06] pt-4">
                  <Link
                    href="/portfolio"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5F5F7] transition-colors group-hover:text-[#06B6D4]"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
