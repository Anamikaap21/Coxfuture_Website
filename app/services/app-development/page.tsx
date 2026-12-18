import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/lib/constants";
import { ServiceDetailTemplate } from "@/components/sections/ServiceDetailTemplate";

const service = services.find((s) => s.slug === "app-development");

export const metadata: Metadata = {
  title: service?.title || "App Development",
  description: service?.description,
};

export default function AppDevelopmentPage() {
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}
