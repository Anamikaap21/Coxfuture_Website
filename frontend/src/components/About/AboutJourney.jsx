import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { JOURNEY_CHAPTERS } from '../../data/aboutData';

export default function AboutJourney() {
  const [active, setActive] = useState(0);
  const current = JOURNEY_CHAPTERS[active];
  const fillPct = ((active + 1) / JOURNEY_CHAPTERS.length) * 100;

  const prev = () => setActive((p) => (p === 0 ? JOURNEY_CHAPTERS.length - 1 : p - 1));
  const next = () => setActive((p) => (p === JOURNEY_CHAPTERS.length - 1 ? 0 : p + 1));

  return (
    <section className="cx-band cx-band-purple-deep cx-ab-journey" aria-labelledby="journey-heading">
      <div className="cx-container">
        <div className="cx-ab-jhead">
          <div>
            <span className="cx-eyebrow light">OUR JOURNEY &amp; PHILOSOPHY</span>
            <h2 id="journey-heading" className="cx-h2 light">
              Driven by ideas.
              <span className="cx-it">Built through innovation.</span>
            </h2>
          </div>

          <div className="cx-ab-jctrl">
            <span className="cx-ab-jcount">
              STEP <b>{current.number}</b> / 0{JOURNEY_CHAPTERS.length}
            </span>
            <button
              type="button"
              onClick={prev}
              className="cx-ab-jround"
              aria-label="Previous milestone"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={next}
              className="cx-ab-jround is-fill"
              aria-label="Next milestone"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={current.number}
            className="cx-ab-jstage"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="cx-ab-jtext">
              <span className="cx-ab-jghost" aria-hidden="true">
                {current.number}
              </span>
              <span className="cx-ab-jkicker">{current.kicker}</span>
              <h3>{current.headline}</h3>
              <p>{current.description}</p>
              <div className="cx-ab-jtags">
                {current.highlights.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            <div className="cx-ab-jvisual">
              <span className="cx-ab-jvlabel">{current.visualLabel}</span>
              <span className="cx-ab-jvnum">{current.visualTag}</span>
              <span className="cx-ab-jvsub">{current.shortTitle}</span>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Interactive Milestone Rail (Horizontal Desktop, Vertical Mobile) */}
        <div className="cx-ab-jrail-wrap" role="tablist" aria-label="Company approach milestones">
          <div className="cx-ab-jrail-bar" aria-hidden="true">
            <motion.div
              className="cx-ab-jrail-fill"
              animate={{ width: `${fillPct}%` }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          <div className="cx-ab-jstops">
            {JOURNEY_CHAPTERS.map((chap, idx) => {
              const isOn = idx === active;
              const isDone = idx <= active;
              return (
                <button
                  key={chap.number}
                  type="button"
                  role="tab"
                  aria-selected={isOn}
                  onClick={() => setActive(idx)}
                  className={`cx-ab-jstop ${isOn ? 'is-on' : ''} ${isDone ? 'is-done' : ''}`}
                >
                  <span className="cx-ab-jdot" aria-hidden="true" />
                  <small>{chap.number}</small>
                  <span>{chap.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
