import React from "react";
import { techStack } from "@/lib/constants";
import { Marquee } from "@/components/effects/Marquee";
import { SectionHeading } from "@/components/ui/SectionHeading";

function TechBadge({
  name,
  category,
  color,
}: {
  name: string;
  category: string;
  color: string;
}) {
  const monogram = name
    .split(/[\s.]+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="group flex items-center gap-3.5 rounded-[14px] border border-white/[0.08] bg-[#12121A] px-5 py-3.5 transition-all duration-300 hover:border-white/25 hover:shadow-[0_8px_28px_rgba(124,58,237,0.16)]">
      <div
        className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-white/10 bg-[#0A0A0F] font-heading text-xs font-bold grayscale transition-all duration-300 group-hover:grayscale-0"
        style={{ color }}
      >
        {monogram}
      </div>
      <div className="whitespace-nowrap">
        <p className="font-heading text-sm font-semibold text-[#9CA3AF] transition-colors duration-300 group-hover:text-[#F5F5F7]">
          {name}
        </p>
        <p className="text-[11px] text-[#9CA3AF]/60">{category}</p>
      </div>
    </div>
  );
}

export function TechStack() {
  const firstHalf = techStack.slice(0, 6);
  const secondHalf = techStack.slice(6);

  return (
    <section className="relative py-20 md:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Modern Architecture"
          title="Powered by Proven"
          highlight="Tech"
          subtitle="We choose battle-tested frameworks and ad platforms built for scale, speed, and conversion."
        />
      </div>

      <div className="mx-auto max-w-[1280px] space-y-5 px-4 sm:px-6 lg:px-8">
        <Marquee direction="left" durationSeconds={30} fadeEdges>
          {firstHalf.map((item) => (
            <TechBadge key={item.name} {...item} />
          ))}
        </Marquee>

        <Marquee direction="right" durationSeconds={34} fadeEdges>
          {secondHalf.map((item) => (
            <TechBadge key={item.name} {...item} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
