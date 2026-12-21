import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { Button } from '../components/Buttons/Button';
import './Portfolio.css';

const CATEGORIES = ['All', ...new Set(PROJECTS.map((p) => p.category))];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <main id="main-content" className="cx-page">
      <section className="cx-subpage-hero">
        <div className="cx-subpage-hero-inner">
          <span className="cx-eyebrow light">PORTFOLIO &amp; CASE STUDIES</span>
          <h1>
            Innovation{' '}
            <span className="cx-it">Gallery.</span>
          </h1>
          <p>
            We turn ideas into impactful digital experiences — combining thoughtful design,
            reliable architecture and business-focused engineering.
          </p>
        </div>
      </section>

      <section className="cx-section">
        <div className="cx-port-filters" role="group" aria-label="Filter projects by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`cx-port-filter ${selectedCategory === cat ? 'is-active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="cx-port-grid">
          {filtered.map((proj, idx) => (
            <motion.article
              key={proj.id}
              className="cx-port-card"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <div className="cx-port-head">
                <span className="cx-port-cat">{proj.category}</span>
                <span className="cx-port-num">{proj.index}</span>
              </div>
              <h2>{proj.title}</h2>
              <p className="cx-port-sub">{proj.subtitle}</p>
              <p className="cx-port-overview">{proj.overview}</p>

              <ul className="cx-port-sol">
                {proj.solution.map((s) => (
                  <li key={s}>
                    <Check size={15} />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>

              <div className="cx-port-tech">
                {proj.techStack.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="cx-port-cta">
          <Button to="/contact" variant="primary" size="lg" showArrow>
            Start Your Project
          </Button>
        </div>
      </section>
    </main>
  );
}
