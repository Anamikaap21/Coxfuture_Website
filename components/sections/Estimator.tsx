"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { cn, formatINR } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

type ServiceKey = "Website" | "App" | "Meta Ads" | "SEO" | "GMB";
type Complexity = "Basic" | "Standard" | "Premium";
type Timeline = "1 month" | "3 months" | "6 months";

const SERVICE_PRICING: Record<
  ServiceKey,
  { base: number; weeks: number; label: string }
> = {
  Website: { base: 20000, weeks: 3, label: "Website" },
  App: { base: 70000, weeks: 7, label: "App" },
  "Meta Ads": { base: 15000, weeks: 1, label: "Meta Ads" },
  SEO: { base: 18000, weeks: 4, label: "SEO" },
  GMB: { base: 8500, weeks: 1, label: "GMB" },
};

const COMPLEXITY_MULTIPLIER: Record<Complexity, number> = {
  Basic: 1.0,
  Standard: 1.35,
  Premium: 1.85,
};

const TIMELINE_FACTOR: Record<Timeline, { priceMult: number; weeksTarget: number }> = {
  "1 month": { priceMult: 1.15, weeksTarget: 4 },
  "3 months": { priceMult: 1.0, weeksTarget: 10 },
  "6 months": { priceMult: 0.94, weeksTarget: 18 },
};

function MorphingAmount({ value }: { value: number }) {
  const [displayed, setDisplayed] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const start = prevRef.current;
    const end = value;
    const duration = 380;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayed(Math.round(start + (end - start) * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        prevRef.current = end;
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return <span>{formatINR(displayed)}</span>;
}

export function Estimator() {
  const [selectedServices, setSelectedServices] = useState<ServiceKey[]>([
    "Website",
    "GMB",
  ]);
  const [pages, setPages] = useState<number>(8);
  const [complexity, setComplexity] = useState<Complexity>("Standard");
  const [timeline, setTimeline] = useState<Timeline>("1 month");
  const [pulseKey, setPulseKey] = useState(0);

  const toggleService = (service: ServiceKey) => {
    setSelectedServices((prev) => {
      if (prev.includes(service)) {
        return prev.length > 1 ? prev.filter((s) => s !== service) : prev;
      }
      return [...prev, service];
    });
    setPulseKey((k) => k + 1);
  };

  const estimate = useMemo(() => {
    const servicesBase = selectedServices.reduce(
      (sum, key) => sum + SERVICE_PRICING[key].base,
      0
    );
    const pageAddon =
      selectedServices.includes("Website") || selectedServices.includes("App")
        ? pages * 1800
        : pages * 500;

    const raw =
      (servicesBase + pageAddon) *
      COMPLEXITY_MULTIPLIER[complexity] *
      TIMELINE_FACTOR[timeline].priceMult;

    const minPrice = Math.round((raw * 0.9) / 500) * 500;
    const maxPrice = Math.round((raw * 1.15) / 500) * 500;

    const serviceWeeks = selectedServices.reduce(
      (sum, key) => sum + SERVICE_PRICING[key].weeks,
      0
    );
    const estimatedWeeks = Math.max(
      2,
      Math.min(
        24,
        Math.round(
          (serviceWeeks + pages * 0.25) *
            (complexity === "Premium" ? 1.25 : 1) *
            (timeline === "1 month" ? 0.8 : 1)
        )
      )
    );

    return { minPrice, maxPrice, estimatedWeeks };
  }, [selectedServices, pages, complexity, timeline]);

  const budgetSlug =
    estimate.maxPrice < 25000
      ? "<₹25k"
      : estimate.maxPrice <= 50000
      ? "₹25k–₹50k"
      : estimate.maxPrice <= 100000
      ? "₹50k–₹1L"
      : "₹1L+";

  const primaryService = selectedServices[0] || "Website";
  const mappedService =
    primaryService === "Website"
      ? "Website Development"
      : primaryService === "App"
      ? "App Development"
      : primaryService === "GMB"
      ? "Google My Business (GMB)"
      : primaryService;

  const contactHref = `/contact?service=${encodeURIComponent(
    mappedService
  )}&budget=${encodeURIComponent(budgetSlug)}&estimate=${encodeURIComponent(
    `${formatINR(estimate.minPrice)} - ${formatINR(
      estimate.maxPrice
    )} (${selectedServices.join(", ")}, ${pages} pages, ${complexity}, ${timeline})`
  )}`;

  return (
    <section id="estimator" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Interactive Calculator"
          title="Estimate Your"
          highlight="Project"
          subtitle="Select what you need — get an instant rough estimate."
        />

        <div className="grid grid-cols-1 gap-8 rounded-[20px] border border-white/[0.1] bg-[#12121A] p-6 shadow-[0_24px_64px_rgba(0,0,0,0.5)] sm:p-10 lg:grid-cols-12">
          {/* Left Controls */}
          <div className="space-y-8 lg:col-span-7">
            {/* Services Pill Checkboxes */}
            <div>
              <label className="mb-3 block font-heading text-sm font-semibold uppercase tracking-wider text-[#F5F5F7]">
                1. Select Services
              </label>
              <div className="flex flex-wrap gap-3">
                {(Object.keys(SERVICE_PRICING) as ServiceKey[]).map((key) => {
                  const active = selectedServices.includes(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleService(key)}
                      aria-pressed={active}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-200 cursor-pointer",
                        active
                          ? "border-transparent bg-brand-gradient text-white shadow-[0_6px_20px_rgba(124,58,237,0.4)]"
                          : "border-white/10 bg-[#0A0A0F] text-[#9CA3AF] hover:border-white/25 hover:text-[#F5F5F7]"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-4 w-4 items-center justify-center rounded-full border text-[10px]",
                          active
                            ? "border-white/60 bg-white/20 text-white"
                            : "border-white/20"
                        )}
                      >
                        {active && <Check className="h-3 w-3" />}
                      </span>
                      <span>{key}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pages Slider */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <label
                  htmlFor="estimator-pages"
                  className="font-heading text-sm font-semibold uppercase tracking-wider text-[#F5F5F7]"
                >
                  2. Number of Pages / Screens
                </label>
                <span className="rounded-full bg-[#7C3AED]/20 px-3 py-1 font-heading text-sm font-bold text-[#06B6D4]">
                  {pages} {pages === 1 ? "page" : "pages"}
                </span>
              </div>
              <input
                id="estimator-pages"
                type="range"
                min={1}
                max={30}
                value={pages}
                onChange={(e) => {
                  setPages(Number(e.target.value));
                  setPulseKey((k) => k + 1);
                }}
                className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/10 accent-[#7C3AED]"
              />
              <div className="mt-2 flex justify-between text-xs text-[#9CA3AF]">
                <span>1 Page</span>
                <span>15 Pages</span>
                <span>30 Pages</span>
              </div>
            </div>

            {/* Complexity & Timeline Selects */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="estimator-complexity"
                  className="mb-2 block font-heading text-sm font-semibold uppercase tracking-wider text-[#F5F5F7]"
                >
                  3. Complexity
                </label>
                <select
                  id="estimator-complexity"
                  value={complexity}
                  onChange={(e) => {
                    setComplexity(e.target.value as Complexity);
                    setPulseKey((k) => k + 1);
                  }}
                  className="w-full rounded-[10px] border border-white/[0.1] bg-[#0A0A0F] px-4 py-3 text-sm text-[#F5F5F7] focus:border-[#7C3AED] focus:outline-none"
                >
                  <option value="Basic">Basic (Clean &amp; Essential)</option>
                  <option value="Standard">Standard (Custom Animations &amp; Integrations)</option>
                  <option value="Premium">Premium (Full Custom Architecture &amp; 3D)</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="estimator-timeline"
                  className="mb-2 block font-heading text-sm font-semibold uppercase tracking-wider text-[#F5F5F7]"
                >
                  4. Target Timeline
                </label>
                <select
                  id="estimator-timeline"
                  value={timeline}
                  onChange={(e) => {
                    setTimeline(e.target.value as Timeline);
                    setPulseKey((k) => k + 1);
                  }}
                  className="w-full rounded-[10px] border border-white/[0.1] bg-[#0A0A0F] px-4 py-3 text-sm text-[#F5F5F7] focus:border-[#7C3AED] focus:outline-none"
                >
                  <option value="1 month">1 month (Priority Sprint)</option>
                  <option value="3 months">3 months (Balanced Rollout)</option>
                  <option value="6 months">6 months (Long-Term Growth)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Right Output Panel */}
          <div className="lg:col-span-5">
            <motion.div
              key={pulseKey}
              initial={{ scale: 0.99 }}
              animate={{ scale: [0.99, 1.015, 1] }}
              transition={{ duration: 0.3 }}
              className="flex h-full flex-col justify-between rounded-[16px] border border-[#7C3AED]/40 bg-[#0A0A0F] p-7 shadow-[0_0_40px_rgba(124,58,237,0.16)]"
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#06B6D4]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Instant Estimate</span>
                </div>

                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#9CA3AF]">
                  Estimated Investment Range
                </p>
                <div className="mt-2 font-heading text-3xl font-bold tracking-tight text-brand-gradient sm:text-4xl">
                  <MorphingAmount value={estimate.minPrice} /> –{" "}
                  <MorphingAmount value={estimate.maxPrice} />
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 rounded-[12px] border border-white/[0.06] bg-[#12121A] p-4">
                  <div>
                    <p className="text-xs text-[#9CA3AF]">Estimated Timeline</p>
                    <p className="mt-1 font-heading text-lg font-bold text-[#F5F5F7]">
                      {estimate.estimatedWeeks} weeks
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#9CA3AF]">Selected Scope</p>
                    <p className="mt-1 font-heading text-lg font-bold text-[#F5F5F7]">
                      {selectedServices.length}{" "}
                      {selectedServices.length === 1 ? "Service" : "Services"}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#9CA3AF]">
                  Includes responsive design, technical SEO foundations, analytics tracking, and 30-day post-launch support.
                </p>
              </div>

              <div className="mt-8">
                <Button href={contactHref} size="lg" variant="primary" className="w-full">
                  Get Exact Quote
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
