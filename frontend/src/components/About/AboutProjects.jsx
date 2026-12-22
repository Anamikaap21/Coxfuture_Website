import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { Button } from '../Buttons/Button';

export default function AboutProjects() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const featured = PROJECTS[selectedIdx];

  return (
    <section className="cx-band cx-band-charcoal" aria-labelledby="about-projects-heading">
      <div className="cx-container">
        <div className="cx-head">
          <div>
            <span className="cx-eyebrow light">OUR PROJECTS &amp; CLIENT WORK</span>
            <h2 id="about-projects-heading" className="cx-h2 light">
              Turning ideas into
              <span className="cx-it">meaningful digital experiences.</span>
            </h2>
          </div>
          <Button to="/portfolio" variant="secondary-dark" size="md" showArrow>
            Explore All Projects
          </Button>
        </div>

        {/* Selector Pills */}
        <div className="cx-ab-proj-tabs" role="tablist" aria-label="CoxFuture portfolio projects">
          {PROJECTS.map((proj, idx) => (
            <button
              key={proj.id}
              type="button"
              role="tab"
              aria-selected={idx === selectedIdx}
              onClick={() => setSelectedIdx(idx)}
              className={`cx-ab-ptab ${idx === selectedIdx ? 'is-on' : ''}`}
            >
              <span>{proj.index}</span>
              <span>{proj.title}</span>
            </button>
          ))}
        </div>

        {/* Featured Case Study Card */}
        <AnimatePresence initial={false} mode="wait">
          <motion.article
            key={featured.id}
            className="cx-ab-proj-feature"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            role="tabpanel"
          >
            <div className="cx-ab-proj-media">
              <img
                src={featured.image}
                alt={`${featured.title} — ${featured.category}`}
                loading="lazy"
              />
              <span className="cx-ab-proj-cat">{featured.category}</span>
            </div>

            <div className="cx-ab-proj-body">
              <div className="cx-ab-proj-top">
                <span className="cx-ab-proj-idx">
                  CASE {featured.index} · {featured.category.toUpperCase()}
                </span>
                <h3>{featured.title}</h3>
                <p className="cx-ab-proj-sub">{featured.subtitle}</p>
              </div>

              <div className="cx-ab-proj-cols">
                <div>
                  <strong>BUSINESS CHALLENGE</strong>
                  <p>{featured.challenge}</p>
                </div>
                <div>
                  <strong>SOLUTION DELIVERED</strong>
                  <ul>
                    {featured.solution.map((item) => (
                      <li key={item}>
                        <Check size={14} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="cx-ab-proj-foot">
                <div className="cx-ab-proj-tech">
                  {featured.techStack.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <Button to="/contact" variant="primary" size="sm">
                  Discuss Similar Build <ArrowRight size={14} />
                </Button>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>

        {/* Compact Editorial Grid of All 6 Verified Projects */}
        <div className="cx-ab-proj-mini-grid">
          {PROJECTS.map((proj, idx) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`cx-ab-proj-mini ${idx === selectedIdx ? 'is-selected' : ''}`}
            >
              <div className="cx-ab-pm-head">
                <small>{proj.category}</small>
                <span>{proj.index}</span>
              </div>
              <h4>{proj.title}</h4>
              <p>{proj.overview}</p>
              <div className="cx-ab-pm-tags">
                {proj.techStack.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
