import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Coxfuture Technology.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="font-heading text-4xl font-bold text-[#F5F5F7]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[#9CA3AF]">
          Last updated: December 2026
        </p>

        <div className="mt-10 space-y-6 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#F5F5F7]">
              1. Information We Collect
            </h2>
            <p>
              When you submit a quote request, consultation booking, or newsletter form on Coxfuture Technology, we collect your name, email address, phone number, and project details solely to respond to your inquiry and provide requested services.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#F5F5F7]">
              2. How We Use Your Data
            </h2>
            <p>
              We use your contact details to prepare project proposals, schedule discovery calls, and communicate project updates. We never sell, rent, or trade your personal information to third-party data brokers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#F5F5F7]">
              3. Data Security &amp; Contact
            </h2>
            <p>
              All form submissions are transmitted securely over HTTPS. To request deletion or updates to your contact data, email us at{" "}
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
