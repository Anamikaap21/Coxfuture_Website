import { motion } from 'framer-motion';
import { Button } from '../Buttons/Button';
import { COMPANY_INFO } from '../../data/company';
import HeroUniverse from './HeroUniverse';
import './Hero.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  return (
    <section className="cx-hero" aria-label="Introduction">
      {/* Animated Glowing Orbs */}
      <motion.div
        className="cx-hero-orb cx-hero-orb-1"
        animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.78, 0.55] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />
      <motion.div
        className="cx-hero-orb cx-hero-orb-2"
        animate={{ scale: [1, 1.12, 1], opacity: [0.4, 0.65, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        aria-hidden="true"
      />

      {/* Architectural Hex Grid */}
      <svg className="cx-hero-grid" viewBox="0 0 1440 760" fill="none" aria-hidden="true">
        <defs>
          <pattern id="cxHexPattern" width="84" height="72" patternUnits="userSpaceOnUse">
            <path
              d="M21 0L63 0L84 36L63 72L21 72L0 36Z"
              stroke="rgba(234,227,255,0.06)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="1440" height="760" fill="url(#cxHexPattern)" />
      </svg>

      <div className="cx-hero-inner">
        <div className="cx-hero-main">
          {/* LEFT COLUMN */}
          <motion.div
            className="cx-hero-copy"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.span variants={itemVariants} className="cx-hero-kicker">
              COXFUTURE TECHNOLOGIES · NOIDA SECTOR 63
            </motion.span>

            <motion.h1 variants={itemVariants}>
              {COMPANY_INFO.heroHeadlineMain}{" "}
              <span className="cx-hero-it">{COMPANY_INFO.heroHeadlineAccent}</span>
            </motion.h1>

            <motion.p variants={itemVariants} className="cx-hero-sub">
              {COMPANY_INFO.heroDescription}
            </motion.p>

            <motion.div variants={itemVariants} className="cx-hero-ctas">
              <Button to="/contact" variant="primary" size="lg" showArrow>
                Start Your Project
              </Button>
              <Button href="#services" variant="secondary-dark" size="lg">
                Explore Our Services
              </Button>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN: Interactive 3D Technology Universe */}
          <motion.div
            className="cx-hero-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            <HeroUniverse />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
