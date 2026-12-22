"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { footerLinks, SITE_CONFIG, socialLinks } from "@/lib/constants";

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes("@")) return;
    setSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <footer className="relative border-t border-transparent bg-[#0A0A0F] pt-16 pb-10">
      {/* Gradient top border */}
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 top-0 h-[1px] bg-brand-gradient opacity-60"
      />

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Col A: Brand + Tagline + Socials */}
          <div className="space-y-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-heading text-2xl font-bold tracking-tight"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-brand-gradient text-sm font-bold text-white">
                C
              </span>
              <span>
                <span className="text-[#F5F5F7]">Cox</span>
                <span className="text-brand-gradient">future</span>
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-[#9CA3AF]">
              {SITE_CONFIG.tagline} Full-stack websites, mobile apps, Meta Ads, SEO &amp; Google My Business optimization for growth-focused Indian SMBs.
            </p>

            <div className="flex flex-wrap gap-2.5">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-[10px] border border-white/[0.08] bg-[#12121A] px-3 py-1.5 text-xs font-medium text-[#9CA3AF] transition-all hover:border-[#7C3AED]/50 hover:text-[#F5F5F7]"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Company certifications"
            >
              <a
                href="https://businessfirms.co/company/coxfuture-technologies-pvt-ltd"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BusinessFirms certified company profile"
                className="inline-flex items-center justify-center transition-transform hover:-translate-y-0.5"
              >
                <Image
                  src="https://businessfirms.co/images/bfirms-certified.png"
                  alt="BusinessFirms certified company badge"
                  width={200}
                  height={220}
                  className="h-[70px] w-16 shrink-0 object-contain"
                />
              </a>
            </div>
          </div>

          {/* Col B: Quick Links */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.12em] text-[#F5F5F7]">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#9CA3AF] transition-colors hover:text-[#F5F5F7]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col C: Services */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.12em] text-[#F5F5F7]">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#9CA3AF] transition-colors hover:text-[#06B6D4]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col D: Contact + Newsletter */}
          <div className="space-y-5">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.12em] text-[#F5F5F7]">
              Get in Touch
            </h3>
            <ul className="space-y-3 text-sm text-[#9CA3AF]">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#F5F5F7]"
                >
                  <Mail className="h-4 w-4 text-[#7C3AED]" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#F5F5F7]"
                >
                  <Phone className="h-4 w-4 text-[#3B82F6]" />
                  <span>{SITE_CONFIG.phone}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                <span>{SITE_CONFIG.address}</span>
              </li>
            </ul>

            <form onSubmit={handleSubscribe} className="space-y-2 pt-1">
              <label
                htmlFor="footer-newsletter"
                className="block text-xs font-medium text-[#F5F5F7]"
              >
                Growth Insights Newsletter
              </label>
              {subscribed ? (
                <div className="flex items-center gap-2 rounded-[10px] border border-emerald-500/30 bg-emerald-500/10 px-3 py-2.5 text-xs text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Subscribed! Watch your inbox for weekly insights.</span>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    id="footer-newsletter"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-[10px] border border-white/10 bg-[#12121A] px-3 py-2 text-xs text-[#F5F5F7] placeholder:text-[#9CA3AF]/60 focus:border-[#7C3AED] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="inline-flex shrink-0 items-center justify-center rounded-[10px] bg-brand-gradient px-3.5 py-2 text-white transition-opacity hover:opacity-90 cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Legal Strip */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-[#9CA3AF] sm:flex-row">
          <p>© 2026 Coxfuture Technology. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {footerLinks.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[#F5F5F7]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
