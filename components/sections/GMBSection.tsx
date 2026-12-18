"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Clock, MapPin, Navigation, Phone, Star } from "lucide-react";
import { gmbFeatures } from "@/lib/constants";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { GMBStatsStrip } from "@/components/sections/GMBStatsStrip";

export function GMBSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [pinHovered, setPinHovered] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      // Pin drop + bounce on enter
      if (pinRef.current) {
        gsap.fromTo(
          pinRef.current,
          { y: -90, opacity: 0, scale: 0.7 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: "bounce.out",
            scrollTrigger: {
              trigger: el,
              start: "top 75%",
              once: true,
            },
          }
        );
      }

      // Rating stars fill one-by-one
      const stars = el.querySelectorAll(".gmb-star");
      gsap.fromTo(
        stars,
        { scale: 0.4, opacity: 0.25 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.35,
          stagger: 0.14,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: el,
            start: "top 75%",
            once: true,
          },
        }
      );

      // Bullet check SVG stroke draw sequentially
      const checkPaths = el.querySelectorAll<SVGPathElement>(".gmb-check-path");
      checkPaths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      gsap.to(checkPaths, {
        strokeDashoffset: 0,
        duration: 0.45,
        stagger: 0.18,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="gmb-optimization"
      className="relative overflow-hidden bg-[#0A0A0F] pt-24 pb-10 md:pt-32"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#06B6D4]/30 bg-[#06B6D4]/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#06B6D4]">
              <MapPin className="h-3.5 w-3.5" />
              <span>LOCAL SEO</span>
            </div>

            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl md:text-5xl">
              Dominate Local Search with{" "}
              <span className="text-brand-gradient">GMB</span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#9CA3AF] md:text-lg">
              We optimize your Google Business Profile so customers find you first — with reviews, photos, posts &amp; hyperlocal SEO.
            </p>

            <ul className="mt-8 space-y-4">
              {gmbFeatures.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3.5 text-sm font-medium text-[#F5F5F7] sm:text-base"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-gradient/20 border border-[#7C3AED]/40">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-3.5 w-3.5 text-[#06B6D4]"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        className="gmb-check-path"
                        d="M5 13l4 4L19 7"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <Button href="/services/gmb" size="lg" variant="primary">
                Boost My Local Presence
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Right Column: Custom Dark Google Maps Mockup Card */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[20px] border border-white/[0.1] bg-[#12121A] p-4 shadow-[0_24px_64px_rgba(0,0,0,0.65)] sm:p-6">
              {/* Top Search Bar Mockup */}
              <div className="mb-4 flex items-center justify-between rounded-[12px] border border-white/[0.08] bg-[#0A0A0F] px-4 py-2.5 text-xs text-[#9CA3AF]">
                <span className="truncate font-medium text-[#F5F5F7]">
                  Best software agency near me
                </span>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
                  Map Pack #1
                </span>
              </div>

              {/* Stylized Dark Map Grid */}
              <div className="relative h-[340px] w-full overflow-hidden rounded-[16px] border border-white/[0.06] bg-[#0D0E14] sm:h-[380px]">
                <svg
                  viewBox="0 0 600 400"
                  className="h-full w-full opacity-90"
                  aria-hidden="true"
                >
                  {/* City blocks & roads */}
                  <rect width="600" height="400" fill="#0D0E14" />
                  <path
                    d="M0 95 L600 135 M0 245 L600 205 M0 340 L600 320"
                    stroke="#1D2030"
                    strokeWidth="12"
                  />
                  <path
                    d="M120 0 L165 400 M310 0 L295 400 M475 0 L440 400"
                    stroke="#1D2030"
                    strokeWidth="10"
                  />
                  <path
                    d="M40 0 L560 400"
                    stroke="#242942"
                    strokeWidth="4"
                    strokeDasharray="6 6"
                  />
                  {/* Park / Zone tints */}
                  <rect x="180" y="135" width="95" height="65" rx="8" fill="#131B26" />
                  <rect x="335" y="230" width="90" height="72" rx="8" fill="#151726" />
                  {/* Competitor muted pins */}
                  <circle cx="145" cy="115" r="7" fill="#4B5563" />
                  <circle cx="460" cy="275" r="7" fill="#4B5563" />
                  <circle cx="185" cy="300" r="7" fill="#4B5563" />
                </svg>

                {/* Central Glowing Brand Pin + Hoverable Info Card */}
                <div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                  onMouseEnter={() => setPinHovered(true)}
                  onMouseLeave={() => setPinHovered(false)}
                >
                  <div ref={pinRef} className="relative flex flex-col items-center">
                    {/* Pulse Rings */}
                    <span
                      aria-hidden="true"
                      className="absolute -inset-5 animate-ping rounded-full bg-[#7C3AED]/30"
                      style={{ animationDuration: "2.6s" }}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -inset-3 rounded-full bg-[#06B6D4]/20 blur-md"
                    />

                    {/* Pin Button */}
                    <button
                      type="button"
                      onClick={() => setPinHovered((v) => !v)}
                      aria-label="Inspect top-ranked Google Business Profile pin"
                      className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/80 bg-brand-gradient text-white shadow-[0_0_32px_rgba(124,58,237,0.8)] transition-transform duration-200 hover:scale-110 cursor-pointer"
                    >
                      <MapPin className="h-6 w-6 fill-white/20" />
                    </button>

                    <span className="mt-2 rounded-full border border-white/15 bg-[#0A0A0F]/90 px-2.5 py-0.5 text-[11px] font-medium text-[#F5F5F7] backdrop-blur-md">
                      Hover or tap pin
                    </span>
                  </div>

                  {/* Pop-up Info Card on Pin Hover */}
                  <AnimatePresence>
                    {pinHovered && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.92, y: 8 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute bottom-full left-1/2 z-30 mb-3 w-72 -translate-x-1/2 rounded-[16px] border border-[#7C3AED]/45 bg-[#12121A]/98 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-xl"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="font-heading text-sm font-bold text-[#F5F5F7]">
                              Coxfuture Technology
                            </h4>
                            <p className="text-[11px] text-[#9CA3AF]">
                              Software &amp; Digital Marketing Agency
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                            <Clock className="h-2.5 w-2.5" />
                            Open Now
                          </span>
                        </div>

                        <div className="mt-2.5 flex items-center gap-1.5">
                          <span className="text-xs font-bold text-[#F5F5F7]">4.9</span>
                          <div className="flex items-center gap-0.5 text-amber-400">
                            {Array.from({ length: 5 }).map((_, idx) => (
                              <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                            ))}
                          </div>
                          <span className="text-[11px] text-[#9CA3AF]">(142 reviews)</span>
                        </div>

                        {/* 3 Photo Thumbnails */}
                        <div className="mt-3 grid grid-cols-3 gap-1.5">
                          <div className="h-12 rounded-[8px] bg-gradient-to-br from-[#7C3AED]/40 to-[#3B82F6]/30 border border-white/10" />
                          <div className="h-12 rounded-[8px] bg-gradient-to-br from-[#3B82F6]/40 to-[#06B6D4]/30 border border-white/10" />
                          <div className="h-12 rounded-[8px] bg-gradient-to-br from-[#06B6D4]/40 to-[#7C3AED]/30 border border-white/10" />
                        </div>

                        <div className="mt-3 flex items-center gap-2 border-t border-white/[0.08] pt-2.5 text-[11px] font-medium text-[#06B6D4]">
                          <span className="inline-flex items-center gap-1">
                            <Phone className="h-3 w-3" /> Call
                          </span>
                          <span>•</span>
                          <span className="inline-flex items-center gap-1">
                            <Navigation className="h-3 w-3" /> Directions
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Bottom Rating Bar inside Map Card */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-[12px] border border-white/[0.08] bg-[#0A0A0F]/90 px-4 py-2.5 backdrop-blur-md">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="gmb-star h-3.5 w-3.5 fill-current"
                        />
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-[#F5F5F7]">
                      4.9 Verified Score
                    </span>
                  </div>
                  <span className="text-xs font-medium text-[#06B6D4]">
                    +312% Calls
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Infinite Marquee Strip Below Split Screen */}
      <GMBStatsStrip />
    </section>
  );
}
