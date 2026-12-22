import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../../data/testimonials';
import './Testimonials.css';

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const current = TESTIMONIALS[active];

  const handlePrev = () => {
    setActive((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActive((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="testimonials-section"
      className="cx-band cx-band-grey"
      aria-labelledby="testimonials-heading"
    >
      <div className="cx-container">
      <div className="cx-head">
        <div>
          <span className="cx-eyebrow">CLIENT REVIEWS</span>
          <h2 id="testimonials-heading" className="cx-h2">
            What Our
            <span className="cx-it">Clients Say.</span>
          </h2>
        </div>
        <p className="cx-head-p">
          Verified feedback from founders and managing directors who partnered with CoxFuture to
          ship their digital products.
        </p>
      </div>

      <div className="cx-voices">
        <figure className="cx-voice-feature">
          <div className="cx-voice-top">
            <span className="cx-voice-tag">{current.tag}</span>
            <span className="cx-voice-count">
              0{active + 1} / 0{TESTIMONIALS.length}
            </span>
          </div>

          <div className="cx-voice-quote-mark" aria-hidden="true">
            “
          </div>

          <AnimatePresence initial={false} mode="wait">
            <motion.blockquote
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {current.quote}
            </motion.blockquote>
          </AnimatePresence>

          <figcaption className="cx-voice-caption">
            <img
              src={current.avatar}
              alt={current.name}
              width="56"
              height="56"
              className="cx-voice-avatar"
              loading="lazy"
            />
            <div className="cx-voice-who">
              <strong>{current.name}</strong>
              <span>
                {current.designation}, {current.company} · {current.location}
              </span>
            </div>

            <div className="cx-voice-nav">
              <button
                type="button"
                className="cx-tnav"
                onClick={handlePrev}
                aria-label="Previous client testimonial"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="cx-tnav is-primary"
                onClick={handleNext}
                aria-label="Next client testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </figcaption>
        </figure>

        <div className="cx-voices-side">
          {TESTIMONIALS.map((item, idx) => {
            const isSelected = idx === active;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(idx)}
                className={`cx-tcard ${isSelected ? 'is-selected' : ''}`}
              >
                <div className="cx-tcard-head">
                  <span className="cx-tcard-tag">{item.tag}</span>
                  <span className="cx-tcard-index">0{idx + 1}</span>
                </div>
                <p className="cx-tcard-q">“{item.quote}”</p>
                <div className="cx-tcard-by">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    width="40"
                    height="40"
                    loading="lazy"
                  />
                  <div>
                    <strong>{item.name}</strong>
                    <span>
                      {item.designation}, {item.company}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
      </div>
    </section>
  );
}
