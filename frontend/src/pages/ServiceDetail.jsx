import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Layers } from 'lucide-react';
import { SERVICES } from '../data/services';
import ContactForm from '../components/ContactForm/ContactForm';
import { Button } from '../components/Buttons/Button';
import './ServiceDetail.css';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const otherServices = SERVICES.filter((s) => s.slug !== slug);

  return (
    <main id="main-content" className="cx-page">
      <section className="cx-subpage-hero">
        <div className="cx-subpage-hero-inner">
          <Link to="/services" className="cx-back-link">
            <ArrowLeft size={15} />
            <span>Back to All Services</span>
          </Link>
          <span className="cx-eyebrow light">
            SERVICE {service.number} · {service.badge.toUpperCase()}
          </span>
          <h1>
            {service.title}
            <span className="cx-it">Built for Scale.</span>
          </h1>
          <p>{service.overview}</p>

          <div className="cx-sd-hero-pills">
            {service.subServices.map((sub) => (
              <span key={sub}>{sub}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="cx-section">
        <div className="cx-sd-layout">
          <div className="cx-sd-main">
            <div className="cx-sd-block">
              <span className="cx-eyebrow">WHAT WE DELIVER</span>
              <h2 className="cx-h2">
                Core Deliverables &amp;
                <span className="cx-it">Capabilities.</span>
              </h2>
              <ul className="cx-sd-deliverables">
                {service.deliverables.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="cx-sd-block cx-sd-stack-box">
              <div className="cx-sd-stack-head">
                <Layers size={18} />
                <h3>Technologies &amp; Tooling</h3>
              </div>
              <div className="cx-sd-stack-tags">
                {service.techStack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <p className="cx-sd-note">{service.engagementNote}</p>
            </div>
          </div>

          <aside className="cx-sd-form-aside">
            <div className="cx-contact-form-card">
              <span className="cx-eyebrow">REQUEST A PROPOSAL</span>
              <h3 className="cx-sd-form-title">Discuss {service.shortTitle}</h3>
              <p className="cx-sd-form-sub">
                Share your goals and our specialists will respond with a tailored plan.
              </p>
              <ContactForm
                defaultService={service.title}
                sourcePage={`service-${service.slug}`}
              />
            </div>
          </aside>
        </div>
      </section>

      <section className="cx-section cx-sd-more">
        <div className="cx-head">
          <div>
            <span className="cx-eyebrow">EXPLORE MORE</span>
            <h2 className="cx-h2">
              Other Engineering
              <span className="cx-it">Capabilities.</span>
            </h2>
          </div>
          <Button to="/services" variant="outline" size="md">
            View All Services
          </Button>
        </div>

        <div className="cx-sd-others">
          {otherServices.map((other) => (
            <Link key={other.slug} to={`/services/${other.slug}`} className="cx-sd-other-card">
              <span>{other.number}</span>
              <h4>{other.title}</h4>
              <p>{other.subServices.join(' · ')}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
