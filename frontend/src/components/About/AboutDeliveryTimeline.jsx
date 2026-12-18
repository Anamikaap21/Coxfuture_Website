import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DELIVERY_APPROACH } from '../../data/aboutData';

export default function AboutDeliveryTimeline() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = DELIVERY_APPROACH[activeIdx];
  const progressPct = ((activeIdx + 1) / DELIVERY_APPROACH.length) * 100;

  return (
    <section className="cx-band cx-band-charcoal" aria-labelledby="delivery-approach-heading">
      <div className="cx-container">
        <div className="cx-head">
          <div>
            <span className="cx-eyebrow light">OUR DELIVERY APPROACH</span>
            <h2 id="delivery-approach-heading" className="cx-h2 light">
              From the first conversation
              <span className="cx-it">to the final delivery.</span>
            </h2>
          </div>
          <p className="cx-head-p light">
            A structured six-stage workflow that keeps scope clear, quality verifiable, and every
            release aligned with your business goals.
          </p>
        </div>

        {/* Desktop Interactive Horizontal Timeline */}
        <div
          className="cx-ab-delivery-desktop"
          role="tablist"
          aria-label="CoxFuture delivery stages"
        >
          <div className="cx-ab-track-bar" aria-hidden="true">
            <motion.div
              className="cx-ab-track-fill"
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          <div className="cx-ab-delivery-grid">
            {DELIVERY_APPROACH.map((step, idx) => {
              const isActive = idx === activeIdx;
              const isPassed = idx <= activeIdx;
              return (
                <motion.button
                  key={step.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`cx-ab-dnode ${isActive ? 'is-active' : ''} ${
                    isPassed ? 'is-passed' : ''
                  }`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                >
                  <span className="cx-ab-dnum">{step.number}</span>
                  <span className="cx-ab-ddot" aria-hidden="true" />
                  <strong>{step.title}</strong>
                  <span className="cx-ab-dtag">{step.tag}</span>
                  <p>{step.description}</p>
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.number}
              className="cx-ab-dspotlight"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              role="tabpanel"
            >
              <div>
                <span className="cx-ab-dsp-kicker">
                  STAGE {current.number} · {current.tag.toUpperCase()}
                </span>
                <h3>{current.title}</h3>
              </div>
              <p>{current.description}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile Vertical Timeline */}
        <ol className="cx-ab-delivery-mobile">
          {DELIVERY_APPROACH.map((step, idx) => (
            <motion.li
              key={step.number}
              className="cx-ab-vitem"
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
            >
              <div className="cx-ab-vrail" aria-hidden="true">
                <span className="cx-ab-vdot" />
              </div>
              <div className="cx-ab-vcard">
                <span>
                  {step.number} · {step.tag.toUpperCase()}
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
