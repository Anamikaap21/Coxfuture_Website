import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/ContactForm";
import { Consultation } from "@/components/sections/Consultation";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Coxfuture Technology for Website Development, App Development, Meta Ads, SEO, or GMB Optimization.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{
    service?: string;
    budget?: string;
    estimate?: string;
  }>;
}) {
  const params = await searchParams;
  const initialMessage = params.estimate
    ? `Estimated scope from calculator: ${params.estimate}. Please share an exact proposal.`
    : "";

  return (
    <div className="pt-20">
      <ContactForm
        initialService={params.service || ""}
        initialBudget={params.budget || ""}
        initialMessage={initialMessage}
      />
      <Consultation />
    </div>
  );
}
