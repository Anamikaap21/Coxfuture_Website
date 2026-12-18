import type { Metadata } from "next";
import { companyTimeline, companyValues } from "@/lib/constants";
import { Team } from "@/components/sections/Team";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Coxfuture Technology — our mission, engineering standards, leadership team, and how we help Indian SMBs scale online.",
};

export default function AboutPage() {
  return (
    <div className="pt-28">
      <section className="relative overflow-hidden py-16 md:py-24">
        <div
          aria-hidden="true"
          className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60"
        />
        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-white/10 bg-[#12121A] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#06B6D4]">
              Our Story
            </span>
            <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl md:text-6xl">
              Building World-Class Digital Engines for{" "}
              <span className="text-brand-gradient">Indian Businesses</span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
              Coxfuture Technology was founded with a straightforward conviction: small and medium businesses deserve the same engineering precision, design craft, and performance marketing rigor that global enterprises command — without bloated retainers or agency jargon.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="border-y border-white/[0.08] bg-[#0D0D14] py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold text-[#F5F5F7]">
            Our Core Values
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {companyValues.map((val) => (
              <div
                key={val.title}
                className="rounded-[16px] border border-white/[0.08] bg-[#12121A] p-7"
              >
                <h3 className="font-heading text-xl font-bold text-[#F5F5F7]">
                  {val.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold text-[#F5F5F7]">
            Our Journey
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {companyTimeline.map((item) => (
              <div
                key={item.year}
                className="rounded-[16px] border border-white/[0.08] bg-[#12121A] p-7"
              >
                <span className="font-heading text-3xl font-bold text-brand-gradient">
                  {item.year}
                </span>
                <h3 className="mt-3 font-heading text-lg font-bold text-[#F5F5F7]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#9CA3AF]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Team />
      <CTABanner />
    </div>
  );
}
