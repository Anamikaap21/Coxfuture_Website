import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Code2,
  Cloud,
  BrainCircuit,
  Smartphone,
  ShieldCheck,
  BarChart3,
  ArrowUpRight,
} from 'lucide-react';
import './ServiceCard.css';

const ICON_MAP = {
  Code2,
  Cloud,
  BrainCircuit,
  Smartphone,
  ShieldCheck,
  BarChart3,
};

export default function ServiceCard({ service, index = 0 }) {
  const Icon = ICON_MAP[service.icon] || Code2;
  const isFeatured = service.badge === 'Popular';
  const isCharcoal = index % 2 === 1 && !isFeatured;

  return (
    <motion.article
      className={`cx-svc-card ${isFeatured ? 'is-featured' : ''} ${
        isCharcoal ? 'is-charcoal' : ''
      }`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Distinctive geometric corner accent */}
      <svg
        className="cx-svc-pattern"
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="96" cy="24" r="46" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1.2" />
        <circle cx="96" cy="24" r="24" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1.2" />
      </svg>

      <div className="cx-svc-top">
        <span className="cx-svc-num">{service.number}</span>
        <div className="cx-svc-right">
          {service.badge && <span className="cx-svc-badge">{service.badge}</span>}
          <span className="cx-svc-icon" aria-hidden="true">
            <Icon size={20} />
          </span>
        </div>
      </div>

      <h3 className="cx-svc-title">{service.title}</h3>
      <p className="cx-svc-desc">{service.description}</p>

      <ul className="cx-svc-subs" aria-label={`${service.title} capabilities`}>
        {service.subServices.map((sub) => (
          <li key={sub}>{sub}</li>
        ))}
      </ul>

      <div className="cx-svc-foot">
        <Link to={`/services/${service.slug}`} className="cx-svc-link">
          <span>Explore Service</span>
          <ArrowUpRight size={16} className="cx-svc-arrow" aria-hidden="true" />
        </Link>
      </div>
    </motion.article>
  );
}
