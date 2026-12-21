import { motion } from 'framer-motion';
import {
  HeartPulse,
  GraduationCap,
  ShoppingBag,
  Building2,
  UtensilsCrossed,
  Landmark,
  Truck,
  Factory,
  Check,
} from 'lucide-react';
import { INDUSTRIES } from '../data/industries';
import { Button } from '../components/Buttons/Button';
import './Industries.css';

const ICON_MAP = {
  HeartPulse,
  GraduationCap,
  ShoppingBag,
  Building2,
  UtensilsCrossed,
  Landmark,
  Truck,
  Factory,
};

export default function Industries() {
  return (
    <main id="main-content" className="cx-page">
      <section className="cx-subpage-hero">
        <div className="cx-subpage-hero-inner">
          <span className="cx-eyebrow light">INDUSTRIES WE SERVE</span>
          <h1>
            Technology That Understands{' '}
            <span className="cx-it">Your Industry.</span>
          </h1>
          <p>
            Every sector carries distinct workflows, compliance expectations and user behaviors.
            CoxFuture builds software engineered around real domain realities.
          </p>
        </div>
      </section>

      <section className="cx-section">
        <div className="cx-ind-detail-list">
          {INDUSTRIES.map((ind, idx) => {
            const Icon = ICON_MAP[ind.icon] || Building2;
            return (
              <motion.article
                key={ind.slug}
                id={ind.slug}
                className="cx-ind-detail-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.03 }}
              >
                <div className="cx-ind-detail-left">
                  <div className="cx-ind-detail-head">
                    <span className="cx-ind-detail-icon">
                      <Icon size={22} />
                    </span>
                    <span className="cx-ind-detail-num">{ind.number}</span>
                  </div>
                  <h2>{ind.name}</h2>
                  <p>{ind.overview}</p>
                  <Button to="/contact" variant="outline" size="sm" showArrow>
                    Build for {ind.name}
                  </Button>
                </div>

                <div className="cx-ind-detail-right">
                  <span className="cx-ind-sol-label">TAILORED SOLUTIONS</span>
                  <ul>
                    {ind.solutions.map((sol) => (
                      <li key={sol}>
                        <Check size={16} />
                        <span>{sol}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
