"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { SITE_CONFIG, socialLinks } from "@/lib/constants";
import {
  BUDGET_OPTIONS,
  contactFormSchema,
  SERVICE_OPTIONS,
  type ContactFormValues,
} from "@/lib/validations";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";

interface ContactFormProps {
  initialService?: string;
  initialBudget?: string;
  initialMessage?: string;
}

export function ContactForm({
  initialService = "",
  initialBudget = "",
  initialMessage = "",
}: ContactFormProps) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: initialService || "",
      budget: initialBudget || "",
      message: initialMessage || "",
    },
  });

  useEffect(() => {
    if (initialService) setValue("service", initialService);
    if (initialBudget) setValue("budget", initialBudget);
    if (initialMessage) setValue("message", initialMessage);
  }, [initialService, initialBudget, initialMessage, setValue]);

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(
          data.error || "Unable to submit your inquiry. Please try again."
        );
      }

      router.push("/thank-you");
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : "Network error occurred. Please try again."
      );
    }
  };

  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hello Coxfuture Technology, I'd like to discuss a project."
  )}`;

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Start a Project"
          title="Let's Talk About Your"
          highlight="Growth"
          subtitle="Tell us what you want to build or scale. We reply within 2 business hours."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Form */}
          <div className="rounded-[20px] border border-white/[0.1] bg-[#12121A] p-7 shadow-[0_24px_64px_rgba(0,0,0,0.45)] sm:p-9 lg:col-span-7">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Input
                  label="Name*"
                  placeholder="Your full name"
                  error={errors.name?.message}
                  {...register("name")}
                />
                <Input
                  label="Email*"
                  type="email"
                  placeholder="you@company.com"
                  error={errors.email?.message}
                  {...register("email")}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <Input
                  label="Phone*"
                  type="tel"
                  placeholder="+91 98765 43210"
                  error={errors.phone?.message}
                  {...register("phone")}
                />
                <Select
                  label="Service*"
                  placeholder="Select service"
                  options={SERVICE_OPTIONS}
                  error={errors.service?.message}
                  {...register("service")}
                />
                <Select
                  label="Budget*"
                  placeholder="Select budget"
                  options={BUDGET_OPTIONS}
                  error={errors.budget?.message}
                  {...register("budget")}
                />
              </div>

              <Textarea
                label="Message*"
                placeholder="Tell us about your business, goals, and timeline..."
                error={errors.message?.message}
                {...register("message")}
              />

              {serverError && (
                <div className="rounded-[10px] border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  {serverError}
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={isSubmitting}
                className="w-full"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending Inquiry...</span>
                  </>
                ) : (
                  <>
                    <span>Send Project Inquiry</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Right: Contact Info Cards */}
          <div className="space-y-4 lg:col-span-5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-[16px] border border-white/[0.08] bg-[#12121A] p-5 transition-all hover:border-emerald-500/50 hover:shadow-[0_12px_32px_rgba(37,211,102,0.16)]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-[#25D366]/15 text-[#25D366]">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div>
                <p className="font-heading text-base font-bold text-[#F5F5F7]">
                  WhatsApp Direct
                </p>
                <p className="text-sm text-[#9CA3AF] group-hover:text-[#F5F5F7]">
                  Chat instantly with our team →
                </p>
              </div>
            </a>

            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="group flex items-center gap-4 rounded-[16px] border border-white/[0.08] bg-[#12121A] p-5 transition-all hover:border-[#7C3AED]/50"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-[#7C3AED]/15 text-[#7C3AED]">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <p className="font-heading text-base font-bold text-[#F5F5F7]">
                  Email Us
                </p>
                <p className="text-sm text-[#9CA3AF] group-hover:text-[#F5F5F7]">
                  {SITE_CONFIG.email}
                </p>
              </div>
            </a>

            <a
              href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
              className="group flex items-center gap-4 rounded-[16px] border border-white/[0.08] bg-[#12121A] p-5 transition-all hover:border-[#3B82F6]/50"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-[#3B82F6]/15 text-[#3B82F6]">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <p className="font-heading text-base font-bold text-[#F5F5F7]">
                  Call Directly
                </p>
                <p className="text-sm text-[#9CA3AF] group-hover:text-[#F5F5F7]">
                  {SITE_CONFIG.phone}
                </p>
              </div>
            </a>

            <div className="rounded-[16px] border border-white/[0.08] bg-[#12121A] p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-[#06B6D4]/15 text-[#06B6D4]">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-heading text-base font-bold text-[#F5F5F7]">
                    Bengaluru Studio
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">
                    {SITE_CONFIG.address}
                  </p>
                </div>
              </div>

              {/* Stylized Map Placeholder */}
              <div className="mt-4 flex h-28 items-center justify-center rounded-[12px] border border-white/[0.06] bg-[#0A0A0F] bg-grid-pattern">
                <div className="flex items-center gap-2 rounded-full border border-[#06B6D4]/40 bg-[#12121A] px-3.5 py-1.5 text-xs font-medium text-[#06B6D4]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Bengaluru • Serving Clients Pan-India</span>
                </div>
              </div>

              {/* Social Icons Row */}
              <div className="mt-4 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-[8px] border border-white/[0.08] bg-[#0A0A0F] px-3 py-1.5 text-xs font-medium text-[#9CA3AF] transition-colors hover:border-[#7C3AED]/50 hover:text-[#F5F5F7]"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
