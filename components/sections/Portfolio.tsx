"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { projects } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/effects/TiltCard";

const CATEGORIES = ["All", "Website", "App", "Ads", "SEO"] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Selected Work"
          title="Our Recent"
          highlight="Work"
          subtitle="Real digital products and growth engines shipped for ambitious Indian businesses."
        />

        {/* Filter Tabs */}
        <LayoutGroup id="portfolio-tabs">
          <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "relative rounded-[10px] px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer",
                    isActive
                      ? "text-white"
                      : "border border-white/[0.08] bg-[#12121A] text-[#9CA3AF] hover:text-[#F5F5F7]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolio-tab-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-[10px] bg-brand-gradient shadow-[0_6px_24px_rgba(124,58,237,0.35)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          {/* Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.div
                  layout
                  key={project.slug}
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <TiltCard className="overflow-hidden p-0" maxTilt={6}>
                    <div className="group relative aspect-[16/11] w-full overflow-hidden rounded-[16px]">
                      <Image
                        src={project.image}
                        alt={project.title}
                        width={800}
                        height={560}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.08]"
                      />

                      {/* Persistent Top Tag */}
                      <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                        <span className="rounded-full border border-white/15 bg-[#0A0A0F]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#F5F5F7] backdrop-blur-md">
                          {project.category}
                        </span>
                        <span className="rounded-full bg-brand-gradient px-3 py-1 text-[11px] font-semibold text-white shadow-md">
                          {project.resultBadge}
                        </span>
                      </div>

                      {/* Dark Gradient Overlay sliding up on hover */}
                      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#0A0A0F] via-[#0A0A0F]/85 to-transparent p-6 opacity-95 transition-all duration-300 md:translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                        <p className="text-xs font-medium text-[#06B6D4]">
                          {project.client}
                        </p>
                        <h3 className="mt-1 font-heading text-xl font-bold text-[#F5F5F7]">
                          {project.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#9CA3AF]">
                          {project.description}
                        </p>
                        <Link
                          href="/portfolio"
                          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#06B6D4]"
                        >
                          <span>View Case Study</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>
    </section>
  );
}
