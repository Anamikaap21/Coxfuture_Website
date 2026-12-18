"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { ArrowDown, ArrowRight, Rocket, Star } from "lucide-react";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { HeroSvgFallback } from "@/components/sections/HeroCanvas";

const HeroCanvas = dynamic(() => import("@/components/sections/HeroCanvas"), {
  ssr: false,
  loading: () => <HeroSvgFallback />,
});

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const textColRef = useRef<HTMLDivElement>(null);
  const visualColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".hero-badge",
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55 }
      )
        .fromTo(
          ".hero-word",
          { y: 36, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.08 },
          "-=0.25"
        )
        .fromTo(
          ".hero-sub",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          "-=0.3"
        )
        .fromTo(
          ".hero-ctas",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          "-=0.25"
        )
        .fromTo(
          ".hero-rating",
          { opacity: 0 },
          { opacity: 1, duration: 0.45 },
          "-=0.2"
        )
        .fromTo(
          visualColRef.current,
          { scale: 0.88, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.85 },
          "-=0.7"
        );

      // Scroll parallax: headline moves up slightly faster than 3D element
      if (textColRef.current && visualColRef.current) {
        gsap.to(textColRef.current, {
          y: -55,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(visualColRef.current, {
          y: -25,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0A0A0F] pt-24 pb-20"
    >
      {/* Background: gradient mesh + faint grid lines + grain overlay */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid-pattern absolute inset-0 opacity-70" />
        <div className="animate-gradient-shift absolute -left-32 top-1/4 h-[420px] w-[420px] rounded-full bg-[#7C3AED]/20 blur-[130px]" />
        <div className="animate-gradient-shift absolute -right-24 bottom-1/4 h-[460px] w-[460px] rounded-full bg-[#06B6D4]/15 blur-[140px]" />
        <div className="bg-noise absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0A0A0F] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Column */}
        <div ref={textColRef} className="lg:col-span-7">
          <div className="hero-badge mb-6 inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#12121A]/90 px-4 py-1.5 text-xs font-medium text-[#F5F5F7] shadow-[0_4px_20px_rgba(124,58,237,0.2)] backdrop-blur-md sm:text-sm">
            <Rocket className="h-3.5 w-3.5 text-[#06B6D4]" />
            <span>Trusted by 30+ businesses</span>
          </div>

          <h1
            className="font-heading font-bold tracking-tight text-[#F5F5F7] leading-[1.04]"
            style={{ fontSize: "clamp(3rem, 6vw, 5.75rem)" }}
          >
            <span className="hero-word mr-[0.24em] inline-block">We</span>
            <span className="hero-word mr-[0.24em] inline-block">Build</span>
            <span className="hero-word text-brand-gradient mr-[0.24em] inline-block">
              Digital
            </span>
            <span className="hero-word text-brand-gradient inline-block">
              Futures
            </span>
          </h1>

          <p className="hero-sub mt-6 max-w-2xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg md:text-xl">
            Websites, Apps, Ads &amp; SEO that actually convert. Coxfuture Technology is your growth partner in the digital world.
          </p>

          <div className="hero-ctas mt-9 flex flex-wrap items-center gap-4">
            <Button href="/contact" size="lg" variant="primary">
              Get a Quote
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="#portfolio" size="lg" variant="secondary">
              View Our Work
            </Button>
          </div>

          <div className="hero-rating mt-8 inline-flex items-center gap-2.5 text-sm text-[#9CA3AF]">
            <div className="flex items-center gap-0.5 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span>
              <strong className="font-semibold text-[#F5F5F7]">4.9/5</strong> average rating from 50+ clients
            </span>
          </div>
        </div>

        {/* Right Column: R3F 3D on desktop, hidden on mobile/touch per responsive rule */}
        <div
          ref={visualColRef}
          className="hidden lg:col-span-5 lg:flex lg:items-center lg:justify-center"
        >
          <HeroCanvas />
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#trust-bar"
        aria-label="Scroll to explore"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-[#9CA3AF] transition-colors hover:text-[#F5F5F7]"
      >
        <span>Scroll to explore</span>
        <ArrowDown className="h-4 w-4 animate-bounce text-[#06B6D4]" />
      </a>
    </section>
  );
}
