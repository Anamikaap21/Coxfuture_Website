import type { Metadata } from "next";
import { ArrowRight, Briefcase, MapPin } from "lucide-react";
import { careerOpenings, companyValues } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Coxfuture Technology. Explore open engineering, design, SEO, and performance marketing roles.",
};

export default function CareersPage() {
  return (
    <div className="pt-28 pb-24">
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-white/10 bg-[#12121A] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#06B6D4]">
              Join Our Team
            </span>
            <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl md:text-6xl">
              Build With{" "}
              <span className="text-brand-gradient">Coxfuture</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
              We are a remote-friendly team of builders, designers, and growth marketers helping Indian SMBs ship products they are proud of.
            </p>
          </div>

          {/* Culture */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {companyValues.map((val) => (
              <div
                key={val.title}
                className="rounded-[16px] border border-white/[0.08] bg-[#12121A] p-6"
              >
                <h2 className="font-heading text-lg font-bold text-[#F5F5F7]">
                  {val.title}
                </h2>
                <p className="mt-2 text-sm text-[#9CA3AF]">{val.description}</p>
              </div>
            ))}
          </div>

          {/* Open Positions */}
          <div className="mt-16">
            <h2 className="font-heading text-3xl font-bold text-[#F5F5F7]">
              Open Positions
            </h2>
            <div className="mt-8 space-y-4">
              {careerOpenings.map((role) => (
                <div
                  key={role.title}
                  className="flex flex-col justify-between gap-6 rounded-[16px] border border-white/[0.08] bg-[#12121A] p-6 transition-all hover:border-[#7C3AED]/45 md:flex-row md:items-center"
                >
                  <div className="space-y-2">
                    <h3 className="font-heading text-xl font-bold text-[#F5F5F7]">
                      {role.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#9CA3AF]">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#06B6D4]" />
                        {role.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Briefcase className="h-3.5 w-3.5 text-[#7C3AED]" />
                        {role.type} • {role.experience}
                      </span>
                    </div>
                    <p className="max-w-2xl text-sm text-[#9CA3AF]">
                      {role.summary}
                    </p>
                  </div>

                  <Button
                    href={`/contact?service=Other&estimate=${encodeURIComponent(
                      `Applying for role: ${role.title}`
                    )}`}
                    variant="secondary"
                    size="md"
                    className="shrink-0"
                  >
                    Apply Now
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
