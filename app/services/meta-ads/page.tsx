import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/lib/constants";
import { ServiceDetailTemplate } from "@/components/sections/ServiceDetailTemplate";

const service = services.find((s) => s.slug === "meta-ads");

export const metadata: Metadata = {
  title: service?.title || "Meta Ads",
  description: service?.description,
};

export default function MetaAdsPage() {
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}
