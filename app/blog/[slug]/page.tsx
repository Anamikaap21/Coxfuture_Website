import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { blogs } from "@/lib/constants";
import { CTABanner } from "@/components/sections/CTABanner";

export async function generateStaticParams() {
  return blogs.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogs.find((b) => b.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogs.find((b) => b.slug === slug);

  if (!post) notFound();

  return (
    <div className="pt-28">
      <article className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#9CA3AF] transition-colors hover:text-[#F5F5F7]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to all posts</span>
          </Link>

          <div className="mt-8">
            <span className="inline-flex rounded-full border border-white/10 bg-[#12121A] px-3.5 py-1 text-xs font-semibold text-[#06B6D4]">
              {post.category}
            </span>
            <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl md:text-5xl">
              {post.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[#9CA3AF] sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-4 w-4 text-[#7C3AED]" />
                {post.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#06B6D4]" />
                {post.date}
              </span>
              <span>•</span>
              <span>{post.readTime}</span>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-[16px] border border-white/[0.08]">
            <Image
              src={post.image}
              alt={post.title}
              width={800}
              height={480}
              priority
              className="h-auto w-full object-cover"
            />
          </div>

          <div className="mt-10 space-y-8">
            <p className="text-lg leading-relaxed text-[#F5F5F7]/90">
              {post.excerpt}
            </p>
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="font-heading text-2xl font-bold text-[#F5F5F7]">
                  {section.heading}
                </h2>
                <p className="text-base leading-relaxed text-[#9CA3AF]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </article>

      <CTABanner />
    </div>
  );
}
