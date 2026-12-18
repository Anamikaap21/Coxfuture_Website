"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Calendar,
  CheckCircle2,
  ExternalLink,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import {
  consultationFormSchema,
  type ConsultationFormValues,
} from "@/lib/validations";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";

const TIME_SLOTS = [
  "10:00 AM – 11:00 AM IST",
  "11:30 AM – 12:30 PM IST",
  "2:00 PM – 3:00 PM IST",
  "4:30 PM – 5:30 PM IST",
  "6:30 PM – 7:30 PM IST",
];

export function Consultation() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ConsultationFormValues>({
    resolver: zodResolver(consultationFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      preferredDate: "",
      preferredTime: "",
    },
  });

  const onSubmit = async (values: ConsultationFormValues) => {
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          phone: values.phone,
          service: "Free 30-Min Strategy Call",
          budget: "Consultation",
          message: `Consultation requested for ${values.preferredDate} at ${values.preferredTime}.`,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Unable to book slot right now.");
      }

      setSubmitted(true);
      reset();
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  };

  return (
    <section
      id="consultation"
      className="relative bg-[#0D0D14] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Strategy Session"
          title="Book a Free Strategy"
          highlight="Call"
          subtitle="Pick a direct Calendly slot or request a callback at your preferred time."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Option A: Calendly Embed / Direct Booking Card */}
          <div className="flex flex-col justify-between rounded-[20px] border border-white/[0.1] bg-[#12121A] p-7 sm:p-9 lg:col-span-5">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] bg-brand-gradient text-white">
                <Calendar className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-heading text-2xl font-bold text-[#F5F5F7]">
                Option A: Instant Calendly Slot
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                View live availability and lock in a 30-minute video discovery call directly on our calendar.
              </p>

              <div className="mt-6 rounded-[14px] border border-dashed border-white/15 bg-[#0A0A0F] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#06B6D4]">
                  Calendly Integration Ready
                </p>
                <p className="mt-1.5 text-xs text-[#9CA3AF]">
                  Placeholder link:{" "}
                  <code className="text-[#F5F5F7]">{SITE_CONFIG.calendlyUrl}</code>{" "}
                  (replace <code className="text-[#F5F5F7]">calendlyUrl</code> in{" "}
                  <code className="text-[#F5F5F7]">lib/constants.ts</code>).
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <Button
                href={SITE_CONFIG.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                variant="secondary"
                className="w-full"
              >
                Open Calendly Scheduler
                <ExternalLink className="h-4 w-4" />
              </Button>
              <p className="flex items-center justify-center gap-2 text-xs text-[#9CA3AF]">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>No commitment. No spam. Just honest advice.</span>
              </p>
            </div>
          </div>

          {/* Option B: Simple Callback Request Form */}
          <div className="rounded-[20px] border border-white/[0.1] bg-[#12121A] p-7 sm:p-9 lg:col-span-7">
            <h3 className="font-heading text-2xl font-bold text-[#F5F5F7]">
              Option B: Request a Scheduled Callback
            </h3>
            <p className="mt-2 text-sm text-[#9CA3AF]">
              Prefer a phone or WhatsApp call? Share your preferred date &amp; time slot below.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-[16px] border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
                <h4 className="mt-3 font-heading text-xl font-bold text-[#F5F5F7]">
                  Strategy Call Requested!
                </h4>
                <p className="mt-2 text-sm text-[#9CA3AF]">
                  Our lead strategist has received your slot details via instant WhatsApp &amp; email alert and will confirm shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-5 text-sm font-semibold text-[#06B6D4] hover:underline cursor-pointer"
                >
                  Schedule another time
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Input
                    label="Full Name*"
                    placeholder="Rahul Sharma"
                    error={errors.name?.message}
                    {...register("name")}
                  />
                  <Input
                    label="Email Address*"
                    type="email"
                    placeholder="rahul@company.in"
                    error={errors.email?.message}
                    {...register("email")}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <Input
                    label="Phone / WhatsApp*"
                    type="tel"
                    placeholder="+91 98765 43210"
                    error={errors.phone?.message}
                    {...register("phone")}
                  />
                  <Input
                    label="Preferred Date*"
                    type="date"
                    error={errors.preferredDate?.message}
                    {...register("preferredDate")}
                  />
                  <Select
                    label="Preferred Time*"
                    placeholder="Choose slot"
                    options={TIME_SLOTS}
                    error={errors.preferredTime?.message}
                    {...register("preferredTime")}
                  />
                </div>

                {serverError && (
                  <p className="rounded-[10px] border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-xs text-red-300">
                    {serverError}
                  </p>
                )}

                <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <p className="text-xs text-[#9CA3AF]">
                    No commitment. No spam. Just honest advice.
                  </p>
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Booking...</span>
                      </>
                    ) : (
                      <span>Confirm Strategy Call</span>
                    )}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
