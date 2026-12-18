import React from "react";
import { faqs } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";

export function FAQ() {
  return (
    <section id="faq" className="relative bg-[#0D0D14] py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Got Questions?"
          title="Frequently Asked"
          highlight="Questions"
          subtitle="Clear answers about timelines, pricing, post-launch care, and monthly marketing."
        />

        <div className="mx-auto max-w-3xl">
          <Accordion items={faqs} />
        </div>
      </div>
    </section>
  );
}
