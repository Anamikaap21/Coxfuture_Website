import { motion } from 'framer-motion';
import { useParams } from 'react-router';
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
import NotFound from './NotFound';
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
  const { slug } = useParams();
  const industry = INDUSTRIES.find((item) => item.slug === slug);
  if (slug && !industry) return <NotFound />;
  const visibleIndustries = industry ? [industry] : INDUSTRIES;

  return (
    <main id="main-content" className="cx-page">
      <section className="cx-subpage-hero">
        <div className="cx-subpage-hero-inner">
          <span className="cx-eyebrow light">{industry ? industry.name : 'INDUSTRIES WE SERVE'}</span>
          <h1>
            Software Development for{' '}
            <span className="cx-it">{industry ? `${industry.name}.` : 'Your Industry.'}</span>
          </h1>
          <p>
            {industry ? industry.shortDescription : 'CoxFuture plans and builds websites, mobile apps and custom software for healthcare, education, e-commerce, logistics and other industries. Each project is shaped around its users, workflows and goals.'}
          </p>
        </div>
      </section>

      <section className="cx-section">
        <div className="cx-ind-detail-list">
          {visibleIndustries.map((ind, idx) => {
            const Icon = ICON_MAP[ind.icon] || Building2;
            return (
              <motion.article
                key={ind.slug}
                id={ind.slug}
                className="cx-ind-detail-card"
                initial={false}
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
                  <Button to={industry ? '/contact' : `/industries/${ind.slug}`} variant="outline" size="sm" showArrow>
                    {industry ? `Build for ${ind.name}` : `Explore ${ind.name}`}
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
        {industry && (
          <Button to="/industries" variant="outline" size="sm" style={{ marginTop: 24 }}>
            View all industries
          </Button>
        )}
      </section>
    </main>
  );
}
