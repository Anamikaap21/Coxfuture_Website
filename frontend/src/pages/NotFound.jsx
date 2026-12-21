import { Button } from '../components/Buttons/Button';

export default function NotFound() {
  return (
    <main id="main-content" className="cx-page">
      <section className="cx-subpage-hero">
        <div className="cx-subpage-hero-inner">
          <span className="cx-eyebrow light">404 · PAGE NOT FOUND</span>
          <h1>
            This Page Doesn&apos;t{' '}
            <span className="cx-it">Exist Yet.</span>
          </h1>
          <p>
            The route you followed may have moved or been renamed. Head back to the CoxFuture
            homepage or explore our services.
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 28 }}>
            <Button to="/" variant="primary" size="lg" showArrow>
              Back to Home
            </Button>
            <Button to="/services" variant="secondary-dark" size="lg">
              Explore Services
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
