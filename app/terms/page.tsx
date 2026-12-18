import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for Coxfuture Technology.",
};

export default function TermsPage() {
  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="font-heading text-4xl font-bold text-[#F5F5F7]">
          Terms of Service
        </h1>
        <p className="mt-3 text-sm text-[#9CA3AF]">
          Last updated: December 2026
        </p>

        <div className="mt-10 space-y-6 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#F5F5F7]">
              1. Scope &amp; Proposals
            </h2>
            <p>
              All software development, mobile application, Meta Ads, SEO, and Google My Business projects are governed by a mutually signed Statement of Work detailing deliverables, milestone timelines, and payment schedules.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#F5F5F7]">
              2. Intellectual Property
            </h2>
            <p>
              Upon completion of final milestone payments, full ownership of custom source code and design assets developed specifically for your engagement transfers directly to your company.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#F5F5F7]">
              3. Governing Law &amp; Contact
            </h2>
            <p>
              These terms are governed by the laws of India. Questions regarding these terms can be directed to{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-[#06B6D4] hover:underline"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
