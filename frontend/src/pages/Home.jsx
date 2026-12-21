import { useState, useEffect, useRef } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  HeartPulse,
  GraduationCap,
  ShoppingBag,
  Building2,
  UtensilsCrossed,
  Landmark,
  Truck,
  Factory,
  ArrowRight,
  ArrowUpRight,
  Check,
  Plus,
  Minus,
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
} from "lucide-react";
import Hero from "../components/Hero/Hero";
import ServiceCard from "../components/ServiceCard/ServiceCard";
import ProcessSection from "../components/ProcessSection/ProcessSection";
import Testimonials from "../components/Testimonials/Testimonials";
import ContactForm from "../components/ContactForm/ContactForm";
import { Button } from "../components/Buttons/Button";
import { PRIORITIZED_SERVICES } from "../data/services";
import { INDUSTRIES } from "../data/industries";
import { COMPANY_INFO } from "../data/company";
import { COMPANY_STATS } from "../data/stats";
import { PROJECTS } from "../data/projects";
import { FAQS } from "../data/faqs";
import "./Home.css";

const INDUSTRY_ICONS = {
  HeartPulse,
  GraduationCap,
  ShoppingBag,
  Building2,
  UtensilsCrossed,
  Landmark,
  Truck,
  Factory,
};

function AnimatedCounter({ target, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setCount(target);
      return;
    }

    let frame;
    const duration = 1100;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return (
    <span ref={ref} className="cx-stat-num">
      {count}
      <small>{suffix}</small>
    </span>
  );
}

export default function Home() {
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const activeProject = PROJECTS[activeProjectIdx];

  return (
    <main id="main-content" className="cx-page">
      {/* SECTION 1: HERO */}
      <Hero />

      {/* SECTION 2: COMPANY INTRODUCTION (WHITE) */}
      <section
        className="cx-band cx-band-white cx-intro-band"
        aria-labelledby="intro-heading"
      >
        <div className="cx-container cx-intro-container">
          <div className="cx-intro-grid">
            <div>
              <span className="cx-eyebrow">ENGINEERING PARTNER</span>
              <h2 id="intro-heading" className="cx-intro-title">
                Software Engineering Built for{" "}
                <span>Real Business Impact.</span>
              </h2>
            </div>
            <p className="cx-intro-copy">
              Based in Noida Sector 63, <strong>{COMPANY_INFO.name}</strong> is a
              software development company focused on website development and
              mobile app development. We work with clients across India and
              accept projects from international clients. SEO and Meta Ads are
              secondary services.
            </p>
          </div>

          <div
            className="cx-cap-strip"
            aria-label="Core engineering capabilities"
          >
            <span className="cx-cap-label">CORE CAPABILITIES</span>
            <div className="cx-cap-pills">
              {COMPANY_INFO.capabilities.map((cap) => (
                <span key={cap} className="cx-cap-pill">
                  <i aria-hidden="true" />
                  {cap}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: OUR SERVICES (LIGHT GREY) */}
      <section
        id="services"
        className="cx-band cx-band-grey"
        aria-labelledby="services-heading"
      >
        <div className="cx-container">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow">OUR SERVICES</span>
              <h2 id="services-heading" className="cx-h2">
                Digital Solutions Built
                <span className="cx-it">Around Your Business.</span>
              </h2>
            </div>
            <p className="cx-head-p">
              End-to-end engineering and growth services designed to help
              businesses build, modernize and scale their digital
              infrastructure.
            </p>
          </div>

          <div className="cx-services-grid">
            {PRIORITIZED_SERVICES.map((service, idx) => (
              <ServiceCard key={service.slug} service={service} index={idx} />
            ))}
          </div>

          <div className="cx-section-action">
            <Button to="/services" variant="outline" size="md" showArrow>
              Explore All Services
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION 4: HOW WE WORK (CHARCOAL GREY) */}
      <ProcessSection />

      {/* SECTION 5: INDUSTRIES WE SERVE (WHITE / SOFT LAVENDER) */}
      <section
        id="industries"
        className="cx-band cx-band-lavender"
        aria-labelledby="industries-heading"
      >
        <div className="cx-container">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow">INDUSTRIES WE SERVE</span>
              <h2 id="industries-heading" className="cx-h2">
                Technology That Understands
                <span className="cx-it">Your Industry.</span>
              </h2>
            </div>
            <p className="cx-head-p">
              Domain-aware software, mobile apps and automation tailored to the
              real operational demands of diverse industries.
            </p>
          </div>

          <div className="cx-industries-grid">
            {INDUSTRIES.map((ind, idx) => {
              const Icon = INDUSTRY_ICONS[ind.icon] || Building2;
              return (
                <motion.article
                  key={ind.slug}
                  className="cx-ind-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.04 }}
                >
                  <div className="cx-ind-top">
                    <span className="cx-ind-icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <span className="cx-ind-num">{ind.number}</span>
                  </div>
                  <h3>{ind.name}</h3>
                  <p>{ind.shortDescription}</p>
                  <Link to={`/industries#${ind.slug}`} className="cx-ind-link">
                    <span>View Solutions</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: ABOUT COXFUTURE (DEEP PURPLE / CHARCOAL) */}
      <section
        id="about"
        className="cx-band cx-band-purple-dark cx-about-band"
        aria-labelledby="about-heading"
      >
        <div className="cx-container">
          <div className="cx-about-split">
            <div className="cx-about-copy">
              <span className="cx-eyebrow light">ABOUT COXFUTURE</span>
              <h2 id="about-heading" className="cx-h2 light">
                {COMPANY_INFO.aboutHeadingMain}
                <span className="cx-it">{COMPANY_INFO.aboutHeadingAccent}</span>
              </h2>
              <p className="cx-about-lead">{COMPANY_INFO.aboutDescription}</p>
              <div className="cx-about-actions">
                <Button to="/about" variant="primary" size="md" showArrow>
                  Partner With Us
                </Button>
                <Button to="/services" variant="secondary-dark" size="md">
                  Our Capabilities
                </Button>
              </div>
            </div>

            <div className="cx-pillars-grid">
              {COMPANY_INFO.pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.label}
                  className="cx-pillar-card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                >
                  <span className="cx-pillar-label">{pillar.label}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: COMPANY STATISTICS (DEEP PURPLE)
      <section
        className="cx-band cx-band-purple-deep cx-proof-band"
        aria-labelledby="stats-heading"
      >
        <div className="cx-container">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow light">PROVEN EXECUTION</span>
              <h2 id="stats-heading" className="cx-h2 light">
                Verified Milestones
                <span className="cx-it">Across Projects.</span>
              </h2>
            </div>
            <p className="cx-head-p light">
              Consistent engineering delivery from our Noida studio for startups, SMBs and
              growing enterprises.
            </p>
          </div>

          <div className="cx-proof-grid">
            <div className="cx-proof-hero-stat">
              <span className="cx-proof-beam" aria-hidden="true" />
              <div className="cx-proof-mosaic" aria-hidden="true">
                {Array.from({ length: 36 }).map((_, i) => (
                  <span
                    key={i}
                    className={i % 3 !== 0 || i < 20 ? 'is-lit' : ''}
                    style={{ animationDelay: `${(i % 9) * 0.12}s` }}
                  />
                ))}
              </div>
              <div className="cx-proof-big-copy">
                <AnimatedCounter
                  target={COMPANY_STATS[0].value}
                  suffix={COMPANY_STATS[0].suffix}
                />
                <div>
                  <strong>{COMPANY_STATS[0].label}</strong>
                  <span>{COMPANY_STATS[0].sublabel}</span>
                </div>
              </div>
            </div>

            <div className="cx-proof-side-stats">
              {COMPANY_STATS.slice(1).map((stat) => (
                <div key={stat.id} className="cx-stat-row-card">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  <div className="cx-stat-row-body">
                    <div className="cx-stat-row-head">
                      <strong>{stat.label}</strong>
                      <span>{stat.sublabel}</span>
                    </div>
                    <div className="cx-stat-segs" aria-hidden="true">
                      {Array.from({ length: 20 }).map((_, idx) => (
                        <span
                          key={idx}
                          className={idx < stat.segmentsFilled ? 'is-on' : ''}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section> */}

      {/* SECTION 8: CLIENT TESTIMONIALS (LIGHT GREY) */}
      <Testimonials />

      {/* SECTION 9: PROJECTS / CASE STUDIES (CHARCOAL WITH DARK/LIGHT CARDS) */}
      <section
        id="projects"
        className="cx-band cx-band-charcoal"
        aria-labelledby="projects-heading"
      >
        <div className="cx-container">
          <div className="cx-cases-head">
            <div>
              <span className="cx-eyebrow light">
                PORTFOLIO &amp; CASE STUDIES
              </span>
              <h2 id="projects-heading" className="cx-h2 light">
                Work We&apos;re
                <span className="cx-it">Proud Of.</span>
              </h2>
            </div>

            <div
              className="cx-case-tabs"
              role="tablist"
              aria-label="Featured projects"
            >
              {PROJECTS.map((proj, idx) => (
                <button
                  key={proj.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeProjectIdx}
                  onClick={() => setActiveProjectIdx(idx)}
                  className={`cx-case-tab ${idx === activeProjectIdx ? "is-on" : ""}`}
                >
                  {proj.title}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              className="cx-case-body"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              role="tabpanel"
            >
              <div className="cx-case-title-row">
                <span>
                  PROJECT {activeProject.index} ·{" "}
                  {activeProject.category.toUpperCase()}
                </span>
                <h3>
                  {activeProject.title}{" "}
                  <span className="cx-it">— {activeProject.subtitle}</span>
                </h3>
                <p className="cx-case-overview">{activeProject.overview}</p>
              </div>

              <div className="cx-case-grid">
                <div className="cx-case-box">
                  <span className="cx-case-label">
                    <b>01</b> BUSINESS CHALLENGE
                  </span>
                  <p>{activeProject.challenge}</p>
                  <div className="cx-case-tech">
                    {activeProject.techStack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="cx-case-box is-light">
                  <span className="cx-case-label">
                    <b>02</b> SOLUTION DELIVERED
                  </span>
                  <ul className="cx-case-list">
                    {activeProject.solution.map((item) => (
                      <li key={item}>
                        <span className="cx-check" aria-hidden="true">
                          <Check size={14} />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="cx-case-box is-highlights">
                  <span className="cx-case-label">
                    <b>03</b> ARCHITECTURE SNAPSHOT
                  </span>
                  {activeProject.highlights.map((hl) => (
                    <div key={hl.label} className="cx-highlight-row">
                      <strong>{hl.value}</strong>
                      <span>{hl.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="cx-cases-footer">
            <Link to="/portfolio" className="cx-pill-link">
              <span>View Full Portfolio</span>
              <ArrowRight size={16} />
            </Link>
            <Button to="/contact" variant="primary" size="md" showArrow>
              Discuss Similar Project
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION 10: FAQ (WHITE) */}
      <section
        id="faq"
        className="cx-band cx-band-white"
        aria-labelledby="faq-heading"
      >
        <div className="cx-container">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow">SOFTWARE DEVELOPMENT FAQS</span>
              <h2 id="faq-heading" className="cx-h2">
                Frequently Asked
                <span className="cx-it">Questions.</span>
              </h2>
            </div>
            <p className="cx-head-p">
              Common questions about our custom software development services,
              pricing, timelines and engagement models.
            </p>
          </div>

          <div className="cx-faq-list">
            {FAQS.map((faq, idx) => {
              const isOpen = idx === openFaqIdx;
              return (
                <div
                  key={faq.question}
                  className={`cx-faq-item ${isOpen ? "is-open" : ""}`}
                >
                  <button
                    type="button"
                    className="cx-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                  >
                    <span className="cx-faq-num">0{idx + 1}</span>
                    <span className="cx-faq-q">{faq.question}</span>
                    <span className="cx-faq-icon" aria-hidden="true">
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="cx-faq-panel"
                      >
                        <p>{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 11: FINAL CTA (DEEP PURPLE / ELECTRIC VIOLET GRADIENT) */}
      <section
        className="cx-band cx-final-banner"
        aria-labelledby="final-cta-heading"
      >
        <div className="cx-container cx-final-inner">
          <div className="cx-final-copy">
            <span className="cx-eyebrow ink">READY WHEN YOU ARE</span>
            <h2 id="final-cta-heading" className="cx-h2 ink">
              Let&apos;s Build
              <span className="cx-it">Something Great.</span>
            </h2>
            <p>
              Ready to transform your business? Let&apos;s discuss your idea and
              build a digital solution that helps your business grow.
            </p>
          </div>
          <div className="cx-final-ctas">
            <Button href="#contact" variant="dark" size="lg" showArrow>
              Start Your Project
            </Button>
            <Button to="/contact" variant="outline" size="lg">
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION 12: CONTACT SECTION (LIGHT GREY) */}
      <section
        id="contact"
        className="cx-band cx-band-grey"
        aria-labelledby="contact-heading"
      >
        <div className="cx-container">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow">GET IN TOUCH</span>
              <h2 id="contact-heading" className="cx-h2">
                Start Your Next
                <span className="cx-it">Digital Project.</span>
              </h2>
            </div>
            <p className="cx-head-p">
              Share your requirements with our engineering team in Noida. We
              respond within one business day.
            </p>
          </div>

          <div className="cx-contact-layout">
            <div className="cx-contact-info-card">
              <h3>{COMPANY_INFO.name}</h3>
              <p className="cx-contact-sub">
                Reach out directly by phone, email, or visit our office in
                Sector 63, Noida.
              </p>

              <div className="cx-info-items">
                <div className="cx-info-row">
                  <span className="cx-info-icon" aria-hidden="true">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <strong>Visit Us</strong>
                    <p>{COMPANY_INFO.address.full}</p>
                    <a
                      href={COMPANY_INFO.address.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cx-inline-link"
                    >
                      View on Google Maps <ExternalLink size={13} />
                    </a>
                  </div>
                </div>

                <div className="cx-info-row">
                  <span className="cx-info-icon" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <div>
                    <strong>Call Us</strong>
                    <p>
                      <a href={`tel:${COMPANY_INFO.phones[0].replace(/\s+/g, '')}`}>
                        {COMPANY_INFO.phones[0]}
                      </a>
                      <br />
                      <a href={`tel:${COMPANY_INFO.phones[1].replace(/\s+/g, '')}`}>
                        {COMPANY_INFO.phones[1]}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="cx-info-row">
                  <span className="cx-info-icon" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <div>
                    <strong>Email Us</strong>
                    <p>
                      <a href={`mailto:${COMPANY_INFO.email}`}>
                        {COMPANY_INFO.email}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="cx-info-row">
                  <span className="cx-info-icon" aria-hidden="true">
                    <Clock size={18} />
                  </span>
                  <div>
                    <strong>Business Hours</strong>
                    <p>
                      {COMPANY_INFO.hours.weekdays}
                      <br />
                      {COMPANY_INFO.hours.sunday}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="cx-contact-form-card">
              <ContactForm sourcePage="home" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
