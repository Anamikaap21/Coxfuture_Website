"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { navLinks } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useSmoothScroll } from "@/components/effects/SmoothScroll";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lenis } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      lenis?.stop();
    } else {
      document.body.style.overflow = "";
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [mobileOpen, lenis]);

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-white/[0.08] bg-[#12121A]/85 py-3.5 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.4)]"
            : "bg-transparent py-5 backdrop-blur-sm"
        )}
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2 font-heading text-xl font-bold tracking-tight sm:text-2xl"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-brand-gradient text-sm font-bold text-white shadow-[0_0_20px_rgba(124,58,237,0.45)] transition-transform duration-300 group-hover:scale-105">
              C
            </span>
            <span>
              <span className="text-[#F5F5F7]">Cox</span>
              <span className="text-brand-gradient">future</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "group relative py-1 text-sm font-medium transition-colors duration-200",
                    isActive
                      ? "text-[#F5F5F7]"
                      : "text-[#9CA3AF] hover:text-[#F5F5F7]"
                  )}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute bottom-0 left-0 h-[2px] bg-brand-gradient transition-all duration-300",
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <Button href="/contact" size="sm" variant="primary">
                Get a Quote
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-white/10 bg-[#12121A]/90 text-[#F5F5F7] transition-colors hover:border-[#7C3AED]/50 md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0A0A0F]/98 px-6 pb-10 pt-24 backdrop-blur-2xl md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
              {navLinks.map((link, idx) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * idx + 0.08, duration: 0.35 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center justify-between rounded-[12px] border px-5 py-4 font-heading text-2xl font-semibold transition-colors",
                        isActive
                          ? "border-[#7C3AED]/50 bg-[#12121A] text-white"
                          : "border-white/[0.06] bg-white/[0.02] text-[#9CA3AF] hover:text-white"
                      )}
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="h-5 w-5 text-[#06B6D4]" />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.35 }}
              className="space-y-4 border-t border-white/[0.08] pt-6"
            >
              <Button
                href="/contact"
                variant="primary"
                magnetic={false}
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                Get a Free Quote
                <ArrowRight className="h-4 w-4" />
              </Button>
              <p className="text-center text-xs text-[#9CA3AF]">
                Coxfuture Technology • Web, Apps, Meta Ads, SEO &amp; GMB
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
