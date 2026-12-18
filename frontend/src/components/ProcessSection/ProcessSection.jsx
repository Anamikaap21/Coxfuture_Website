import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROCESS_STEPS } from '../../data/process';
import './ProcessSection.css';

export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = PROCESS_STEPS[activeIndex];

  return (
    <section className="cx-band cx-band-charcoal cx-process-panel" aria-labelledby="process-heading">
      <div className="cx-container">
        <div className="cx-process-head">
          <div>
            <span className="cx-eyebrow light">OUR DEVELOPMENT PROCESS</span>
            <h2 id="process-heading" className="cx-h2 light">
              From Idea
              <span className="cx-it">to Impact.</span>
            </h2>
          </div>
          <p className="cx-head-p light">
            A transparent, eight-stage engineering workflow ensuring architectural clarity,
            predictable sprints, and long-term reliability.
          </p>
        </div>

        {/* Desktop Interactive Horizontal Timeline */}
        <div className="cx-timeline-desktop" role="tablist" aria-label="Development process steps">
          <div className="cx-timeline-track-bar" aria-hidden="true">
            <motion.div
              className="cx-timeline-track-fill"
              animate={{ width: `${((activeIndex + 1) / PROCESS_STEPS.length) * 100}%` }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          <div className="cx-timeline-nodes">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              const isPassed = idx <= activeIndex;
              return (
                <motion.button
                  key={step.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`cx-timeline-node ${isActive ? 'is-active' : ''} ${
                    isPassed ? 'is-passed' : ''
                  }`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                >
                  <span className="cx-node-num">{step.number}</span>
                  <span className="cx-node-dot" aria-hidden="true" />
                  <strong className="cx-node-title">{step.title}</strong>
                  <span className="cx-node-short">{step.shortDetail}</span>
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.number}
              className="cx-step-spotlight"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              role="tabpanel"
            >
              <div className="cx-spotlight-meta">
                <span className="cx-spotlight-badge">
                  STAGE {activeStep.number} · {activeStep.phase.toUpperCase()}
                </span>
                <h3>{activeStep.title}</h3>
              </div>
              <p>{activeStep.description}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile & Tablet Vertical Timeline */}
        <ol className="cx-timeline-mobile">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.li
              key={step.number}
              className="cx-vstep"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
            >
              <div className="cx-vstep-rail" aria-hidden="true">
                <span className="cx-vstep-dot" />
              </div>
              <div className="cx-vstep-body">
                <span className="cx-vstep-num">
                  {step.number} · {step.phase.toUpperCase()}
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
