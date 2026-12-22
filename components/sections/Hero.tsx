"use client";

import React, { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { ensureGsapPlugins, gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";
import { HeroCanvas } from "@/components/sections/HeroCanvas";
import { Button } from "@/components/ui/Button";
import styles from "./Hero.module.css";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

      timeline
        .fromTo(
          copyRef.current?.children ?? [],
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 }
        )
        .fromTo(
          visualRef.current,
          { scale: 0.92, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.85 },
          "-=0.65"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.hero} aria-label="Introduction">
      <div className={styles.background} aria-hidden="true">
        <div className={styles.hexGrid} />
        <div className={styles.glowTop} />
        <div className={styles.glowBottom} />
      </div>

      <div className={styles.inner}>
        <div className={styles.main}>
          <div ref={copyRef} className={styles.copy}>
            <span className={styles.kicker}>
              COXFUTURE TECHNOLOGIES · NOIDA, INDIA
            </span>
            <h1 className={styles.heading}>
              <span className={styles.headingMain}>
                Building Digital
                <br className={styles.desktopBreak} />
                {" "}Experiences
              </span>
              <span className={styles.headingAccent}>
                That Move Businesses
                <br className={styles.desktopBreak} />
                {" "}Forward.
              </span>
            </h1>
            <p className={styles.description}>
              CoxFuture transforms business ideas into powerful digital products
              through custom software development, web and mobile applications,
              AI-powered solutions, and scalable technology.
            </p>
            <div className={styles.actions}>
              <Button
                href="/contact"
                size="lg"
                variant="primary"
                magnetic={false}
                className={styles.primaryButton}
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                href="#services"
                size="lg"
                variant="secondary"
                magnetic={false}
                className={styles.secondaryButton}
              >
                Explore Our Services
              </Button>
            </div>
          </div>

          <div ref={visualRef} className={styles.visual}>
            <HeroCanvas />
          </div>
        </div>
      </div>
    </section>
  );
}
