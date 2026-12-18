import React from "react";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Services } from "@/components/sections/Services";
import { GMBSection } from "@/components/sections/GMBSection";
import { TechStack } from "@/components/sections/TechStack";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Portfolio } from "@/components/sections/Portfolio";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Process } from "@/components/sections/Process";
import { Estimator } from "@/components/sections/Estimator";
import { ResultsDashboard } from "@/components/sections/ResultsDashboard";
import { Testimonials } from "@/components/sections/Testimonials";
import { Team } from "@/components/sections/Team";
import { ComparisonTable } from "@/components/sections/ComparisonTable";
import { FAQ } from "@/components/sections/FAQ";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { CTABanner } from "@/components/sections/CTABanner";
import { Consultation } from "@/components/sections/Consultation";
import { ContactForm } from "@/components/sections/ContactForm";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Services />
      <GMBSection />
      <TechStack />
      <WhyChooseUs />
      <Portfolio />
      <CaseStudies />
      <BeforeAfter />
      <Process />
      <Estimator />
      <ResultsDashboard />
      <Testimonials />
      <Team />
      <ComparisonTable />
      <FAQ />
      <BlogPreview />
      <CTABanner />
      <Consultation />
      <ContactForm />
    </>
  );
}
