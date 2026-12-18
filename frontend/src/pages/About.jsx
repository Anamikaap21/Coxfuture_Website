import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  Code2,
  Layers,
  Smartphone,
  Cloud,
  BrainCircuit,
  ShieldCheck,
  BarChart3,
  GitBranch,
  Sparkles,
  Compass,
  Instagram,
  Linkedin,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import {
  ABOUT_CAPABILITIES,
  COMPANY_PROMISES,
} from '../data/aboutData';
import { Button } from '../components/Buttons/Button';
import AboutDeliveryTimeline from '../components/About/AboutDeliveryTimeline';
import AboutProjects from '../components/About/AboutProjects';
import AboutJourney from '../components/About/AboutJourney';
import FounderVideoPanel from '../components/About/FounderVideoPanel';
import './About.css';

const CAPABILITY_ICONS = {
  Code2,
  Layers,
  Smartphone,
  Cloud,
  BrainCircuit,
  ShieldCheck,
  BarChart3,
  GitBranch,
};

function FounderSocialIcon({ id }) {
  if (id === 'instagram') return <Instagram size={16} aria-hidden="true" />;
  if (id === 'linkedin') return <Linkedin size={16} aria-hidden="true" />;
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.55 14.88L2 22l5.26-1.38A9.93 9.93 0 1 0 12.04 2Zm0 18.14a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 1 1 6.97 3.85Zm4.51-6.16c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.17.25-.64.8-.79.96-.14.17-.29.19-.54.06a6.73 6.73 0 0 1-1.98-1.22 7.45 7.45 0 0 1-1.37-1.71c-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.04 0 1.21.88 2.38 1 2.54.13.17 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.51.59.19 1.12.16 1.54.1.47-.07 1.46-.6 1.67-1.17.2-.57.2-1.06.14-1.17-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}

const heroStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.06 },
  },
};

const heroFadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function About() {
  const [hoveredCap, setHoveredCap] = useState(null);
  const founder = COMPANY_INFO.leadership[0];

  return (
    <main id="main-content" className="cx-page">
      {/* SECTION 1: ABOUT HERO / COMPANY INTRODUCTION */}
      <section className="cx-ab-hero" aria-label="About CoxFuture Introduction">
        <motion.div
          className="cx-ab-hero-orb cx-ab-orb-1"
          animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.7, 0.45] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        />
        <motion.div
          className="cx-ab-hero-orb cx-ab-orb-2"
          animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.6, 0.35] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          aria-hidden="true"
        />

        <div className="cx-ab-hero-inner">
          <motion.div
            className="cx-ab-hero-copy"
            variants={heroStagger}
            initial="hidden"
            animate="visible"
          >
            <motion.span variants={heroFadeUp} className="cx-eyebrow light">
              COXFUTURE TECHNOLOGIES · NOIDA, INDIA
            </motion.span>

            <motion.h1 variants={heroFadeUp}>
              Engineering technology behind
              <span className="cx-ab-hero-it">your next digital transformation.</span>
            </motion.h1>

            <motion.p variants={heroFadeUp} className="cx-ab-hero-desc">
              CoxFuture Technologies builds innovative digital solutions that help businesses turn
              ideas into impactful products. From custom software and web applications to
              AI-powered platforms and scalable enterprise systems, we engineer technology that
              moves businesses forward.
            </motion.p>

            <motion.div variants={heroFadeUp} className="cx-ab-hero-actions">
              <Button to="/contact" variant="primary" size="lg" showArrow>
                Start Your Project
              </Button>
              <Button href="#at-a-glance" variant="secondary-dark" size="lg">
                Explore CoxFuture
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Editorial Visual Composition */}
          <motion.div
            className="cx-ab-hero-visual"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            <div className="cx-ab-photo-stage">
              <div className="cx-ab-photo-main">
                <img
                  src="/images/about-collab.jpg"
                  alt="CoxFuture software engineering workspace and collaboration"
                />
                <div className="cx-ab-photo-overlay" aria-hidden="true" />
              </div>

              <motion.div
                className="cx-ab-photo-inset"
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <img
                  src="/images/about-dev.jpg"
                  alt="Software development workspace at CoxFuture"
                />
              </motion.div>

              <motion.div
                className="cx-ab-float-badge cx-ab-fb-top"
                animate={{ y: [4, -4, 4] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <MapPin size={14} />
                <span>Sector 63 · Noida, India</span>
              </motion.div>

              <motion.div
                className="cx-ab-float-badge cx-ab-fb-bottom"
                animate={{ y: [-3, 5, -3] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Sparkles size={14} />
                <span>Web · Mobile · Cloud · AI</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: COXFUTURE AT A GLANCE (INTERACTIVE BENTO GRID) */}
      <section
        id="at-a-glance"
        className="cx-band cx-band-white"
        aria-labelledby="glance-heading"
      >
        <div className="cx-container">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow">COMPANY SNAPSHOT</span>
              <h2 id="glance-heading" className="cx-h2">
                CoxFuture,
                <span className="cx-it">at a glance.</span>
              </h2>
            </div>
            <p className="cx-head-p">
              Explore where we operate, what we engineer, our official leadership, and how we
              partner with growing organizations.
            </p>
          </div>

          <div className="cx-ab-bento">
            {/* Tile 1: Mission & Quality Philosophy */}
            <motion.article
              className="cx-ab-bento-card cx-b-mission"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
            >
              <span className="cx-ab-blabel light">OUR IDENTITY · {COMPANY_INFO.shortName.toUpperCase()}</span>
              <h3>Quality Over Quantity. Always.</h3>
              <p>{COMPANY_INFO.aboutDescription}</p>
              <div className="cx-ab-bm-footer">
                <span>{COMPANY_INFO.pillars[0].title}</span>
                <a href="#leadership">
                  Leadership <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.article>

            {/* Tile 2: Our Location */}
            <motion.a
              href="#location"
              className="cx-ab-bento-card cx-b-location"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.05 }}
            >
              <span className="cx-ab-blabel">OUR LOCATION</span>
              <div className="cx-ab-bicon">
                <MapPin size={22} />
              </div>
              <div>
                <strong>Noida, India</strong>
                <p>Sector 63 · Dallas 1 Business Park</p>
              </div>
              <span className="cx-ab-blink">
                View Office Details <ArrowRight size={14} />
              </span>
            </motion.a>

            {/* Tile 3: Our Leadership */}
            <motion.a
              href="#leadership"
              className="cx-ab-bento-card cx-b-leader"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.1 }}
            >
              <span className="cx-ab-blabel light">OUR LEADERSHIP</span>
              <div className="cx-ab-bleader-row">
                <img
                  src={founder.image}
                  alt={founder.name}
                  width="64"
                  height="64"
                  loading="lazy"
                />
                <div>
                  <strong>{founder.name}</strong>
                  <span>{founder.role}</span>
                </div>
              </div>
              <span className="cx-ab-blink light">
                Meet Our Founder <ArrowRight size={14} />
              </span>
            </motion.a>

            {/* Tile 4: Our Capabilities */}
            <motion.div
              className="cx-ab-bento-card cx-b-caps"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.12 }}
            >
              <span className="cx-ab-blabel">OUR CAPABILITIES</span>
              <div className="cx-ab-bnum">08</div>
              <p>Eight core engineering capabilities across web, mobile, cloud, AI &amp; data.</p>
              <a href="#what-we-build" className="cx-ab-blink">
                Explore Capabilities <ArrowRight size={14} />
              </a>
            </motion.div>

            {/* Tile 5: What We Build */}
            <motion.div
              className="cx-ab-bento-card cx-b-build"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.16 }}
            >
              <span className="cx-ab-blabel">WHAT WE BUILD</span>
              <h3>Custom Software, Web, Mobile, AI, Cloud &amp; Enterprise Solutions</h3>
              <div className="cx-ab-bchips">
                <span>Custom Software</span>
                <span>Web &amp; SaaS</span>
                <span>Mobile Apps</span>
                <span>AI &amp; ML</span>
                <span>Cloud &amp; DevOps</span>
                <span>Cybersecurity</span>
                <span>Data Analytics</span>
              </div>
            </motion.div>

            {/* Tile 6: Engagement Models Row */}
            <motion.div
              className="cx-ab-bento-card cx-b-models"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.2 }}
            >
              <div className="cx-ab-model-item">
                <span>01 · ENGAGEMENT</span>
                <strong>Fixed Cost Model</strong>
                <p>Defined scopes, predictable milestones, and transparent deliverables.</p>
              </div>
              <div className="cx-ab-model-item">
                <span>02 · ENGAGEMENT</span>
                <strong>Time &amp; Material</strong>
                <p>Flexible sprint capacity for evolving products and continuous iterations.</p>
              </div>
              <div className="cx-ab-model-item">
                <span>03 · ENGAGEMENT</span>
                <strong>Dedicated Engineering</strong>
                <p>Focused technical specialists aligned directly with your product roadmap.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: OUR DELIVERY APPROACH */}
      <AboutDeliveryTimeline />

      {/* SECTION 4: WHAT WE BUILD */}
      <section
        id="what-we-build"
        className="cx-band cx-band-grey"
        aria-labelledby="what-we-build-heading"
      >
        <div className="cx-container">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow">WHAT WE BUILD</span>
              <h2 id="what-we-build-heading" className="cx-h2">
                Technology that powers
                <span className="cx-it">business growth.</span>
              </h2>
            </div>
            <p className="cx-head-p">
              Eight specialized engineering practices working together to take products from concept
              to reliable enterprise scale.
            </p>
          </div>

          <div className="cx-ab-cap-grid">
            {ABOUT_CAPABILITIES.map((cap, idx) => {
              const Icon = CAPABILITY_ICONS[cap.icon] || Code2;
              const isHighlighted = hoveredCap === cap.number || idx === 0 && hoveredCap === null;
              return (
                <motion.article
                  key={cap.number}
                  className={`cx-ab-cap-card ${isHighlighted ? 'is-accent' : ''}`}
                  onMouseEnter={() => setHoveredCap(cap.number)}
                  onMouseLeave={() => setHoveredCap(null)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                >
                  <div className="cx-ab-cap-top">
                    <span className="cx-ab-cap-num">{cap.number}</span>
                    <span className="cx-ab-cap-icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                  </div>

                  <h3>{cap.title}</h3>
                  <p className="cx-ab-cap-sum">{cap.summary}</p>
                  <p className="cx-ab-cap-det">{cap.detail}</p>

                  <div className="cx-ab-cap-foot">
                    <div className="cx-ab-cap-tags">
                      {cap.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <Link to={cap.link} className="cx-ab-cap-link" aria-label={`Explore ${cap.title}`}>
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR PROJECTS / CLIENT SUCCESS */}
      <AboutProjects />

      {/* SECTION 6: OUR JOURNEY */}
      <AboutJourney />

      {/* SECTION 7: OUR MISSION, VISION & VALUES */}
      <section className="cx-band cx-band-lavender" aria-labelledby="values-heading">
        <div className="cx-container">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow">OUR MISSION, VISION &amp; VALUES</span>
              <h2 id="values-heading" className="cx-h2">
                Technology is what we build.
                <span className="cx-it">Trust is how we build it.</span>
              </h2>
            </div>
            <p className="cx-head-p">
              Our mission, vision, and four core commitments guide how we communicate, architect
              software, and stand behind every product we deliver.
            </p>
          </div>

          <div className="cx-ab-pillars">
            {COMPANY_INFO.pillars.map((pillar, idx) => (
              <motion.article
                key={pillar.label}
                className="cx-ab-pillar-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <span className="cx-ab-pillar-label">{pillar.label}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.detail}</p>
              </motion.article>
            ))}
          </div>

          <div className="cx-ab-promises">
            {COMPANY_PROMISES.map((item, idx) => (
              <motion.div
                key={item.number}
                className="cx-ab-promise-row"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <span className="cx-ab-pr-num">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: LEADERSHIP (SINGLE OFFICIAL LEADER: MANISH CHAUDHARY) */}
      <section id="leadership" className="cx-band cx-band-grey" aria-labelledby="leadership-heading">
        <div className="cx-container">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow">OFFICIAL LEADERSHIP</span>
              <h2 id="leadership-heading" className="cx-h2">
                Meet Our
                <span className="cx-it">Founder &amp; Chairman.</span>
              </h2>
            </div>
            <p className="cx-head-p">
              Leadership built on innovation, commitment, and a vision for meaningful digital
              transformation.
            </p>
          </div>

          {founder && (
            <div className="cx-leader-grid">
              <motion.article
                className="cx-leader-showcase"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
              >
                <div className="cx-leader-portrait-wrap">
                  <img
                    src={founder.image}
                    alt={`${founder.name} — ${founder.role}`}
                    width="560"
                    height="448"
                    className="cx-leader-portrait"
                    loading="lazy"
                  />
                </div>

                <div className="cx-leader-content">
                  <div className="cx-leader-badge">FOUNDER &amp; CHAIRMAN</div>
                  <h3>{founder.name}</h3>
                  <span className="cx-leader-role">{founder.role}</span>
                  <p className="cx-leader-bio">{founder.bio}</p>
                  <div className="cx-leader-meta">
                    <span>{COMPANY_INFO.name}</span>
                    <span>Sector 63, Noida, India</span>
                  </div>
                  {Array.isArray(founder.socials) && founder.socials.length > 0 && (
                    <div className="cx-leader-connect">
                      <span className="cx-leader-connect-title">Connect with our Founder</span>
                      <div className="cx-leader-socials">
                        {founder.socials.map((item) => (
                          <a
                            key={item.id}
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={item.ariaLabel}
                            className={`cx-leader-social-btn is-${item.id}`}
                          >
                            <FounderSocialIcon id={item.id} />
                            <span>{item.platform}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.article>

              <FounderVideoPanel video={founder.video} />
            </div>
          )}
        </div>
      </section>

      {/* SECTION 9: OUR LOCATION */}
      <section id="location" className="cx-band cx-band-white" aria-labelledby="location-heading">
        <div className="cx-container">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow">OUR LOCATION</span>
              <h2 id="location-heading" className="cx-h2">
                Rooted in Noida.
                <span className="cx-it">Building for the future.</span>
              </h2>
            </div>
            <p className="cx-head-p">
              Visit our office in Sector 63, Noida, or connect directly with us across phone and
              email.
            </p>
          </div>

          <div className="cx-ab-loc-grid">
            <div className="cx-ab-loc-card">
              <span className="cx-ab-loc-badge">HEADQUARTERS · NOIDA</span>
              <h3>{COMPANY_INFO.name}</h3>
              <p className="cx-ab-loc-addr">{COMPANY_INFO.address.full}</p>

              <div className="cx-ab-loc-details">
                <div>
                  <Phone size={17} aria-hidden="true" />
                  <div>
                    <strong>Phone</strong>
                    <p>
                      <a href={`tel:${COMPANY_INFO.phones[0].replace(/\s+/g, '')}`}>
                        {COMPANY_INFO.phones[0]}
                      </a>{' '}
                      ·{' '}
                      <a href={`tel:${COMPANY_INFO.phones[1].replace(/\s+/g, '')}`}>
                        {COMPANY_INFO.phones[1]}
                      </a>
                    </p>
                  </div>
                </div>

                <div>
                  <Mail size={17} aria-hidden="true" />
                  <div>
                    <strong>Email</strong>
                    <p>
                      <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
                    </p>
                  </div>
                </div>

                <div>
                  <Clock size={17} aria-hidden="true" />
                  <div>
                    <strong>Business Hours</strong>
                    <p>
                      {COMPANY_INFO.hours.weekdays} · {COMPANY_INFO.hours.sunday}
                    </p>
                  </div>
                </div>
              </div>

              <div className="cx-ab-loc-actions">
                <a
                  href={COMPANY_INFO.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cx-btn cx-btn-primary cx-btn-md"
                >
                  <span>Get Directions</span>
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
                <Button to="/contact" variant="outline" size="md">
                  Schedule a Visit
                </Button>
              </div>
            </div>

            <div className="cx-ab-loc-visual">
              <div className="cx-ab-loc-mapcard">
                <div className="cx-ab-map-grid" aria-hidden="true" />
                <div className="cx-ab-map-pin">
                  <span className="cx-ab-pin-ring" />
                  <span className="cx-ab-pin-core">
                    <Compass size={22} />
                  </span>
                </div>
                <div className="cx-ab-map-caption">
                  <span>SECTOR 63 · NOIDA · UTTAR PRADESH 201309</span>
                  <strong>Dallas 1 Business Park, H-202, H Block</strong>
                  <a
                    href={COMPANY_INFO.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open in Google Maps <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: FINAL CTA */}
      <section className="cx-band cx-ab-final-cta" aria-labelledby="about-final-cta-heading">
        <motion.div
          className="cx-ab-cta-orb cx-ab-cta-orb-1"
          animate={{ scale: [1, 1.1, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        />
        <div className="cx-container cx-ab-cta-inner">
          <div className="cx-ab-cta-copy">
            <span className="cx-eyebrow ink">START BUILDING WITH US</span>
            <h2 id="about-final-cta-heading" className="cx-h2 ink">
              Let&apos;s build something
              <span className="cx-it">extraordinary together.</span>
            </h2>
            <p>
              Have an idea, a business challenge, or a digital product in mind? Let&apos;s turn it
              into a powerful technology solution.
            </p>
          </div>
          <div className="cx-ab-cta-buttons">
            <Button to="/contact" variant="dark" size="lg" showArrow>
              Start Your Project
            </Button>
            <Button to="/services" variant="outline-light" size="lg">
              Explore Our Services
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
