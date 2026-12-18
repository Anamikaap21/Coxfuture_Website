"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const nextSlide = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = testimonials[index];

  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Client Stories"
          title="What Our Clients"
          highlight="Say"
          subtitle="Real feedback from Indian founders and business leaders scaling with Coxfuture."
        />

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="mx-auto max-w-4xl"
        >
          <div className="relative overflow-hidden rounded-[20px] border border-white/[0.1] bg-[#12121A] p-7 shadow-[0_24px_64px_rgba(0,0,0,0.5)] sm:p-12">
            <Quote
              aria-hidden="true"
              className="absolute right-8 top-8 h-16 w-16 text-[#7C3AED]/15"
            />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.name}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 48 : -48 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -48 : 48 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) nextSlide();
                  if (info.offset.x > 60) prevSlide();
                }}
                className="cursor-grab active:cursor-grabbing"
              >
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: current.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="mt-6 font-heading text-xl font-medium leading-relaxed text-[#F5F5F7] sm:text-2xl">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                {/* Client Info */}
                <div className="mt-8 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-gradient font-heading text-sm font-bold text-white shadow-[0_6px_20px_rgba(124,58,237,0.4)]">
                    {current.avatar}
                  </div>
                  <div>
                    <p className="font-heading text-base font-bold text-[#F5F5F7]">
                      {current.name}
                    </p>
                    <p className="text-xs text-[#9CA3AF] sm:text-sm">
                      {current.role}, {current.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-6">
              <div className="flex items-center gap-2">
                {testimonials.map((item, idx) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => {
                      setDirection(idx > index ? 1 : -1);
                      setIndex(idx);
                    }}
                    aria-label={`View testimonial from ${item.name}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === index
                        ? "w-8 bg-brand-gradient"
                        : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-white/10 bg-[#0A0A0F] text-[#F5F5F7] transition-colors hover:border-[#7C3AED]/60 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-white/10 bg-[#0A0A0F] text-[#F5F5F7] transition-colors hover:border-[#7C3AED]/60 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
