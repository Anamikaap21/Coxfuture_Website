import ServiceCard from '../components/ServiceCard/ServiceCard';
import ProcessSection from '../components/ProcessSection/ProcessSection';
import { Button } from '../components/Buttons/Button';
import { SERVICES } from '../data/services';
import './Services.css';

export default function Services() {
  return (
    <main id="main-content" className="cx-page">
      <section className="cx-subpage-hero">
        <div className="cx-subpage-hero-inner">
          <span className="cx-eyebrow light">OUR SERVICES</span>
          <h1>
            Digital Solutions Built
            <span className="cx-it">Around Your Business.</span>
          </h1>
          <p>
            From custom software and cloud modernization to mobile apps, AI/ML, cybersecurity, and
            data analytics—explore dedicated engineering capabilities tailored to your goals.
          </p>
        </div>
      </section>

      <section className="cx-band cx-band-grey">
        <div className="cx-container">
          <div className="cx-services-grid">
            {SERVICES.map((service, idx) => (
              <ServiceCard key={service.slug} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />

      <section className="cx-band cx-final-banner">
        <div className="cx-container cx-final-inner">
          <div className="cx-final-copy">
            <span className="cx-eyebrow ink">TAILORED CONSULTATION</span>
            <h2 className="cx-h2 ink">
              Need a Custom
              <span className="cx-it">Architecture Plan?</span>
            </h2>
            <p>
              Tell us what you are building and our engineering leads will prepare a clear scope,
              stack recommendation, and delivery roadmap.
            </p>
          </div>
          <div className="cx-final-ctas">
            <Button to="/contact" variant="dark" size="lg" showArrow>
              Start Your Project
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
