import type { Metadata } from "next";
import { ArrowLeft, CheckCircle2, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Thank You",
  description:
    "Thank you for contacting Coxfuture Technology. Our team will reach out shortly.",
};

export default function ThankYouPage() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hi Coxfuture Technology, I just submitted an inquiry on your website."
  )}`;

  return (
    <section className="flex min-h-[82vh] items-center justify-center px-4 pt-28 pb-20">
      <div className="mx-auto max-w-xl rounded-[24px] border border-white/[0.1] bg-[#12121A] p-8 text-center shadow-[0_24px_64px_rgba(124,58,237,0.2)] sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
          <CheckCircle2 className="h-9 w-9" />
        </div>

        <h1 className="mt-6 font-heading text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl">
          Inquiry Received!
        </h1>

        <p className="mt-4 text-base leading-relaxed text-[#9CA3AF]">
          Thank you for reaching out to{" "}
          <span className="font-semibold text-[#F5F5F7]">
            Coxfuture Technology
          </span>
          . We have sent a confirmation to your email and alerted our senior strategist. Expect a reply within 2 business hours.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href="/" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Button>
          <Button
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            size="md"
          >
            <MessageCircle className="h-4 w-4 text-[#25D366]" />
            Chat on WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
