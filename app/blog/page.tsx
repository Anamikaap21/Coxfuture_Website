import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { blogs } from "@/lib/constants";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description:
    "Practical guides on website conversion, Google My Business optimization, SEO, and Meta Ads for Indian SMBs.",
};

export default function BlogPage() {
  return (
    <div className="pt-28">
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-white/10 bg-[#12121A] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#06B6D4]">
              Coxfuture Journal
            </span>
            <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl md:text-6xl">
              Insights on Digital{" "}
              <span className="text-brand-gradient">Growth</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
              Clear, jargon-free playbooks to help your business capture more leads and outperform competitors online.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3">
            {blogs.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col overflow-hidden rounded-[16px] border border-white/[0.08] bg-[#12121A] transition-all duration-300 hover:-translate-y-1 hover:border-[#7C3AED]/45"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    width={800}
                    height={480}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#0A0A0F]/85 px-3 py-1 text-[11px] font-semibold text-[#06B6D4] backdrop-blur-md">
                    {post.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#9CA3AF]">
                      <Calendar className="h-3.5 w-3.5 text-[#7C3AED]" />
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="mt-3 font-heading text-xl font-bold text-[#F5F5F7]">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="mt-2.5 text-sm text-[#9CA3AF]">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/[0.06] pt-4">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5F5F7] hover:text-[#06B6D4]"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
