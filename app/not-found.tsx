import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[82vh] items-center justify-center px-4 pt-28 pb-20">
      <div className="mx-auto max-w-lg text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-[#12121A] text-[#06B6D4]">
          <Compass className="h-8 w-8" />
        </div>
        <p className="font-heading text-6xl font-bold text-brand-gradient sm:text-7xl">
          404
        </p>
        <h1 className="mt-4 font-heading text-2xl font-bold text-[#F5F5F7] sm:text-3xl">
          Looks like this route took a coffee break.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
          The page you are looking for does not exist or has been moved. Let&apos;s get you back to building your digital future.
        </p>
        <div className="mt-8 flex justify-center">
          <Button href="/" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </div>
    </section>
  );
}
