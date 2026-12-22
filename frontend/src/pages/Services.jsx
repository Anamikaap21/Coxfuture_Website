import ServiceCard from '../components/ServiceCard/ServiceCard';
import ProcessSection from '../components/ProcessSection/ProcessSection';
import { Button } from '../components/Buttons/Button';
import { PRIORITIZED_SERVICES } from '../data/services';
import './Services.css';

export default function Services() {
  return (
    <main id="main-content" className="cx-page cx-services-page">
      <section className="cx-subpage-hero cx-services-hero">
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
          <div className="cx-services-hero-actions">
            <a href="#services-list">Explore services <span aria-hidden="true">&darr;</span></a>
            <a href="/contact">Discuss a project <span aria-hidden="true">&rarr;</span></a>
          </div>
          <aside className="cx-services-hero-index" aria-label="Explore services">
            <span className="cx-services-index-kicker">START HERE / 01—03</span>
            <h2>What can we build together?</h2>
            <a href="/services/web-development"><span>01</span> Website development <b aria-hidden="true">&#8599;</b></a>
            <a href="/services/mobile-app-development"><span>02</span> Mobile app development <b aria-hidden="true">&#8599;</b></a>
            <a href="#services-list"><span>03</span> More engineering services <b aria-hidden="true">&darr;</b></a>
          </aside>
        </div>
      </section>

      <section id="services-list" className="cx-band cx-band-grey cx-services-list">
        <div className="cx-container">
          <div className="cx-services-heading">
          <div><span className="cx-eyebrow ink">OUR CAPABILITIES</span><h2>Find the right service for your next step.</h2></div>
          <p>From a new website to a custom platform, explore the capabilities that fit your project.</p>
        </div>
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
