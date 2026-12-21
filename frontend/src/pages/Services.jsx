import ServiceCard from '../components/ServiceCard/ServiceCard';
import ProcessSection from '../components/ProcessSection/ProcessSection';
import { Button } from '../components/Buttons/Button';
import { PRIORITIZED_SERVICES } from '../data/services';
import './Services.css';

export default function Services() {
  return (
    <main id="main-content" className="cx-page">
      <section className="cx-subpage-hero">
        <div className="cx-subpage-hero-inner">
          <span className="cx-eyebrow light">OUR SERVICES</span>
          <h1>
            Software Development Services{' '}
            <span className="cx-it">in Noida.</span>
          </h1>
          <p>
            Explore website and mobile app development first, followed by custom software and
            other engineering services. CoxFuture is based in Noida and accepts projects across
            India and internationally.
          </p>
        </div>
      </section>

      <section className="cx-band cx-band-grey">
        <div className="cx-container">
          <div className="cx-services-grid">
            {PRIORITIZED_SERVICES.map((service, idx) => (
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
              stack recommendation and delivery roadmap.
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
