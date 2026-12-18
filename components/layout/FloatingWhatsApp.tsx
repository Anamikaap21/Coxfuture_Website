"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { useSmoothScroll } from "@/components/effects/SmoothScroll";

export function FloatingWhatsApp() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [tooltipVisible, setTooltipVisible] = useState(false);
  const { lenis } = useSmoothScroll();

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setShowBackToTop(scrollY > 500);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      setScrollPct(pct);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hi Coxfuture Technology, I would like to discuss a digital project for my business."
  )}`;

  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - scrollPct);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      {/* Back to Top Circular Button with Scroll-Progress Ring */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.7, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 12 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#12121A]/95 text-[#F5F5F7] shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md transition-colors hover:text-white cursor-pointer"
          >
            <svg
              aria-hidden="true"
              className="absolute inset-0 h-12 w-12 -rotate-90"
              viewBox="0 0 44 44"
            >
              <circle
                cx="22"
                cy="22"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="2.5"
              />
              <circle
                cx="22"
                cy="22"
                r={radius}
                fill="none"
                stroke="url(#backToTopGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
              />
              <defs>
                <linearGradient id="backToTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="50%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#06B6D4" />
                </linearGradient>
              </defs>
            </svg>
            <ArrowUp className="relative z-10 h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp CTA */}
      <div
        className="relative flex items-center"
        onMouseEnter={() => setTooltipVisible(true)}
        onMouseLeave={() => setTooltipVisible(false)}
      >
        <AnimatePresence>
          {tooltipVisible && (
            <motion.span
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.2 }}
              className="mr-3 hidden whitespace-nowrap rounded-[10px] border border-white/10 bg-[#12121A] px-3 py-1.5 text-xs font-medium text-[#F5F5F7] shadow-lg sm:inline-block"
            >
              Chat with us
            </motion.span>
          )}
        </AnimatePresence>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_28px_rgba(37,211,102,0.45)] transition-transform duration-300 hover:scale-110"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/45"
            style={{ animationDuration: "2.4s" }}
          />
          <MessageCircle className="relative z-10 h-6 w-6 fill-current" />
        </a>
      </div>
    </div>
  );
}
