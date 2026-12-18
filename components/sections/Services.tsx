"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Globe, Megaphone, Search, Smartphone } from "lucide-react";
import { services } from "@/lib/constants";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/effects/TiltCard";

const iconMap = {
  Globe,
  Smartphone,
  Megaphone,
  Search,
};

export function Services() {
  const gridRef = useRef<HTMLDivElement>(null);
  const coreServices = services.slice(0, 4);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;

    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const cards = grid.querySelectorAll(".service-card-item");
      gsap.fromTo(
        cards,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.15,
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
    <section id="services" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Core Capabilities"
          title="What We"
          highlight="Do"
          subtitle="End-to-end digital services under one roof."
        />

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
        >
          {coreServices.map((service) => {
            const Icon =
              iconMap[service.icon as keyof typeof iconMap] || Globe;

            return (
              <div key={service.slug} className="service-card-item">
                <TiltCard className="h-full p-7 sm:p-9">
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div>
                      {/* Icon in gradient circle */}
                      <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-gradient text-white shadow-[0_8px_24px_rgba(124,58,237,0.35)] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
                        <Icon className="h-6 w-6" />
                      </div>

                      <h3 className="font-heading text-2xl font-bold text-[#F5F5F7]">
                        {service.title}
                      </h3>

                      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                        {service.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/[0.06] pt-5">
                      <span className="text-xs font-medium text-[#9CA3AF]">
                        Starting {service.startingPrice}
                      </span>
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5F5F7] transition-colors group-hover:text-[#06B6D4]"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </TiltCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
