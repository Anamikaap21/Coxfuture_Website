import React from "react";
import { ArrowRight, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { processSteps, type ServiceItem } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { CTABanner } from "@/components/sections/CTABanner";

export function ServiceDetailTemplate({ service }: { service: ServiceItem }) {
  return (
    <div className="pt-28">
      {/* Hero */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div
          aria-hidden="true"
          className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60"
        />
        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#12121A] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#06B6D4]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Coxfuture Service</span>
            </span>

            <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl md:text-6xl">
              {service.title}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
              {service.longDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                size="lg"
                variant="primary"
              >
                Start {service.shortTitle}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/#estimator" size="lg" variant="secondary">
                Calculate Estimate
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included + Pricing Summary */}
      <section className="border-y border-white/[0.08] bg-[#0D0D14] py-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="rounded-[16px] border border-white/[0.08] bg-[#12121A] p-7 lg:col-span-4">
            <h2 className="font-heading text-xl font-bold text-[#F5F5F7]">
              Key Benefits
            </h2>
            <ul className="mt-5 space-y-3.5">
              {service.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-3 text-sm text-[#9CA3AF]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[16px] border border-white/[0.08] bg-[#12121A] p-7 lg:col-span-4">
            <h2 className="font-heading text-xl font-bold text-[#F5F5F7]">
              What&apos;s Included
            </h2>
            <ul className="mt-5 space-y-3.5">
              {service.deliverables.map((del) => (
                <li
                  key={del}
                  className="flex items-start gap-3 text-sm text-[#9CA3AF]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                  <span>{del}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-[16px] border border-[#7C3AED]/45 bg-[#12121A] p-7 shadow-[0_16px_40px_rgba(124,58,237,0.16)] lg:col-span-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#06B6D4]">
                Transparent Starting Plan
              </p>
              <p className="mt-3 font-heading text-4xl font-bold text-brand-gradient">
                {service.startingPrice}
              </p>
              <p className="mt-2 inline-flex items-center gap-2 text-xs text-[#9CA3AF]">
                <Clock className="h-3.5 w-3.5 text-[#3B82F6]" />
                <span>Typical Timeline: {service.timeline}</span>
              </p>
              <p className="mt-4 text-sm text-[#9CA3AF]">
                Custom milestone scope tailored to your business goals with zero hidden fees.
              </p>
            </div>

            <div className="mt-6">
              <Button
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                variant="primary"
                size="md"
                className="w-full"
              >
                Get Custom Proposal
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold text-[#F5F5F7]">
            Our Delivery Process
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div
                key={step.number}
                className="rounded-[16px] border border-white/[0.08] bg-[#12121A] p-6"
              >
                <span className="font-heading text-2xl font-bold text-brand-gradient">
                  {step.number}
                </span>
                <h3 className="mt-3 font-heading text-lg font-bold text-[#F5F5F7]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[#9CA3AF]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service FAQs */}
      <section className="border-t border-white/[0.08] bg-[#0D0D14] py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center font-heading text-3xl font-bold text-[#F5F5F7]">
            Frequently Asked Questions
          </h2>
          <Accordion items={service.faqs} />
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
