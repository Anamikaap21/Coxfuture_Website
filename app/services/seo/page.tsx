import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/lib/constants";
import { ServiceDetailTemplate } from "@/components/sections/ServiceDetailTemplate";

const service = services.find((s) => s.slug === "seo");

export const metadata: Metadata = {
  title: service?.title || "SEO",
  description: service?.description,
};

export default function SeoPage() {
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}
