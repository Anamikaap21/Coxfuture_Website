import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/lib/constants";
import { ServiceDetailTemplate } from "@/components/sections/ServiceDetailTemplate";

const service = services.find((s) => s.slug === "web-development");

export const metadata: Metadata = {
  title: service?.title || "Website Development",
  description: service?.description,
};

export default function WebDevelopmentPage() {
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}
