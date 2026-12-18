import React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CTABanner() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[24px] border border-white/15 bg-[#12121A] px-6 py-16 text-center shadow-[0_24px_80px_rgba(124,58,237,0.25)] sm:px-12 md:py-20">
          {/* Animated gradient mesh background */}
          <div
            aria-hidden="true"
            className="animate-gradient-shift pointer-events-none absolute inset-0 opacity-35"
            style={{
              background:
                "linear-gradient(125deg, rgba(124,58,237,0.65), rgba(59,130,246,0.45), rgba(6,182,212,0.55), rgba(124,58,237,0.65))",
              backgroundSize: "240% 240%",
            }}
          />
          <div
            aria-hidden="true"
            className="bg-noise pointer-events-none absolute inset-0"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              Ready to Build Something Amazing?
            </h2>
            <p className="mt-4 text-base text-[#F5F5F7]/85 md:text-lg">
              Let&apos;s turn your vision into a digital reality. Book a free 30-minute strategy call today.
            </p>
            <div className="mt-8 flex justify-center">
              <Button href="#consultation" size="lg" variant="primary">
                Book Free Consultation
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
