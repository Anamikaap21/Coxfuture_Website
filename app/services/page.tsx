import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Globe,
  MapPin,
  Megaphone,
  Search,
  Smartphone,
} from "lucide-react";
import { services } from "@/lib/constants";
import { TiltCard } from "@/components/effects/TiltCard";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore our full suite of digital services: Website Development, App Development, Meta Ads, SEO, and Google My Business Optimization.",
};

const iconMap = {
  Globe,
  Smartphone,
  Megaphone,
  Search,
  MapPin,
};

export default function ServicesOverviewPage() {
  return (
    <div className="pt-28">
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-white/10 bg-[#12121A] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#06B6D4]">
              All Services
            </span>
            <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl md:text-6xl">
              End-to-End Digital Growth{" "}
              <span className="text-brand-gradient">Solutions</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
              Every service is built to work together — from high-converting websites and mobile apps to hyperlocal GMB rankings, organic SEO, and profitable Meta Ads.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = iconMap[service.icon];
              return (
                <TiltCard key={service.slug} className="h-full p-7">
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div>
                      <div className="mb-5 inline-flex h-13 w-13 items-center justify-center rounded-full bg-brand-gradient text-white shadow-[0_8px_24px_rgba(124,58,237,0.35)]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h2 className="font-heading text-2xl font-bold text-[#F5F5F7]">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                        {service.description}
                      </p>
                      <ul className="mt-5 space-y-2 text-xs text-[#9CA3AF]">
                        {service.features.map((feat) => (
                          <li key={feat} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#06B6D4]" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/[0.06] pt-4">
                      <span className="text-xs font-semibold text-[#06B6D4]">
                        From {service.startingPrice}
                      </span>
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5F5F7] hover:text-[#06B6D4]"
                      >
                        <span>Explore</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
