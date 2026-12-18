import type { Metadata } from "next";
import { Portfolio } from "@/components/sections/Portfolio";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies",
  description:
    "Explore websites, mobile apps, Meta Ads funnels, and SEO case studies delivered by Coxfuture Technology.",
};

export default function PortfolioPage() {
  return (
    <div className="pt-20">
      <Portfolio />
      <CaseStudies />
      <BeforeAfter />
      <CTABanner />
    </div>
  );
}
