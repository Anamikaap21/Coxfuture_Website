import React from "react";
import { Check, X } from "lucide-react";
import { comparisonFeatures } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ComparisonTable() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Clear Differentiation"
          title="Coxfuture vs"
          highlight="Other Agencies"
          subtitle="Why fast-growing Indian businesses switch to a dedicated engineering & growth partner."
        />

        <div className="mx-auto max-w-4xl overflow-x-auto">
          <div className="min-w-[620px] overflow-hidden rounded-[20px] border border-white/[0.1] bg-[#12121A]">
            {/* Header Row */}
            <div className="grid grid-cols-12 border-b border-white/[0.08] bg-[#0A0A0F]/80">
              <div className="col-span-4 px-6 py-5 font-heading text-sm font-semibold uppercase tracking-wider text-[#9CA3AF]">
                Comparison Point
              </div>
              <div className="border-brand-gradient col-span-4 bg-[#7C3AED]/10 px-6 py-5 font-heading text-base font-bold text-[#F5F5F7]">
                Coxfuture Technology
              </div>
              <div className="col-span-4 px-6 py-5 font-heading text-sm font-semibold text-[#9CA3AF]">
                Other Agencies
              </div>
            </div>

            {/* Data Rows */}
            <div className="divide-y divide-white/[0.06]">
              {comparisonFeatures.map((row) => (
                <div
                  key={row.feature}
                  className="grid grid-cols-12 items-center transition-colors hover:bg-white/[0.02]"
                >
                  <div className="col-span-4 px-6 py-4 text-sm font-medium text-[#F5F5F7]">
                    {row.feature}
                  </div>

                  <div className="col-span-4 flex items-center gap-2.5 border-x border-[#7C3AED]/35 bg-[#7C3AED]/[0.06] px-6 py-4 text-sm font-medium text-[#F5F5F7]">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{row.coxfuture}</span>
                  </div>

                  <div className="col-span-4 flex items-center gap-2.5 px-6 py-4 text-sm text-[#9CA3AF]">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500/15 text-red-400">
                      <X className="h-3.5 w-3.5" />
                    </span>
                    <span>{row.others}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
