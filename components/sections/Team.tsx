"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { Github, Linkedin, Twitter } from "lucide-react";
import { team } from "@/lib/constants";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Team() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;

    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const cards = grid.querySelectorAll(".team-card");
      gsap.fromTo(
        cards,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: grid,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="team" className="relative bg-[#0D0D14] py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Leadership & Makers"
          title="Meet the Minds Behind"
          highlight="Coxfuture"
          subtitle="Senior engineers, designers, and growth strategists dedicated to your digital success."
        />

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {team.map((member) => (
            <div
              key={member.name}
              className="team-card group relative overflow-hidden rounded-[16px] border border-white/[0.08] bg-[#12121A] transition-all duration-300 hover:-translate-y-1 hover:border-[#7C3AED]/50 hover:shadow-[0_18px_40px_rgba(124,58,237,0.18)]"
            >
              <div className="relative aspect-[5/4] w-full overflow-hidden bg-[#0A0A0F]">
                <Image
                  src={member.avatar}
                  alt={member.name}
                  width={400}
                  height={460}
                  className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                />

                {/* Social Icons sliding up on hover */}
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-3 bg-gradient-to-t from-[#0A0A0F] via-[#0A0A0F]/80 to-transparent p-4 transition-all duration-300 md:translate-y-full md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                  <a
                    href={member.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#12121A] text-[#F5F5F7] transition-colors hover:border-[#7C3AED] hover:bg-brand-gradient"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a
                    href={member.socials.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on X`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#12121A] text-[#F5F5F7] transition-colors hover:border-[#3B82F6] hover:bg-brand-gradient"
                  >
                    <Twitter className="h-4 w-4" />
                  </a>
                  <a
                    href={member.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on GitHub`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#12121A] text-[#F5F5F7] transition-colors hover:border-[#06B6D4] hover:bg-brand-gradient"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-heading text-lg font-bold text-[#F5F5F7]">
                  {member.name}
                </h3>
                <p className="text-sm font-medium text-[#06B6D4]">
                  {member.role}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#9CA3AF] sm:text-sm">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
