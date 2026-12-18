import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { blogs } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function BlogPreview() {
  return (
    <section id="blog" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Playbooks & Guides"
          title="Latest"
          highlight="Insights"
          subtitle="Actionable strategies on web conversion, local SEO, and paid social written for founders."
        />

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {blogs.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-[16px] border border-white/[0.08] bg-[#12121A] transition-all duration-300 hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-[0_18px_40px_rgba(124,58,237,0.18)]"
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

                  <h3 className="mt-3 font-heading text-xl font-bold leading-snug text-[#F5F5F7] transition-colors group-hover:text-white">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>

                  <p className="mt-2.5 line-clamp-2 text-sm text-[#9CA3AF]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/[0.06] pt-4">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5F5F7] transition-colors group-hover:text-[#06B6D4]"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button href="/blog" variant="secondary" size="md">
            View All Posts
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
