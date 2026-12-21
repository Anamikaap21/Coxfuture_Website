import { COMPANY_INFO } from '../data/company';
import { Button } from '../components/Buttons/Button';

export function PrivacyPolicy() {
  return (
    <main id="main-content" className="cx-page">
      <section className="cx-subpage-hero">
        <div className="cx-subpage-hero-inner">
          <span className="cx-eyebrow light">LEGAL</span>
          <h1>
            Privacy{' '}
            <span className="cx-it">Policy.</span>
          </h1>
          <p>How {COMPANY_INFO.name} collects, protects and handles enquiry information.</p>
        </div>
      </section>

      <section className="cx-section" style={{ maxWidth: 900 }}>
        <h2>Information We Collect</h2>
        <p>
          When you submit a project enquiry through our website contact form, we collect your name,
          email address, phone number, selected service interest and project message solely to
          respond to your request and evaluate your project scope.
        </p>
        <h2>How We Use Your Data</h2>
        <p>
          Your contact details are used strictly for business communication regarding services
          offered by {COMPANY_INFO.name}. We do not sell, rent, or trade your personal information
          to third parties.
        </p>
        <h2>Data Security &amp; Contact</h2>
        <p>
          For privacy questions or data removal requests, email{' '}
          <a href={`mailto:${COMPANY_INFO.email}`} style={{ color: 'var(--purple-primary)', fontWeight: 600 }}>
            {COMPANY_INFO.email}
          </a>{' '}
          or write to {COMPANY_INFO.address.full}.
        </p>
      </section>
    </main>
  );
}

export function TermsOfService() {
  return (
    <main id="main-content" className="cx-page">
      <section className="cx-subpage-hero">
        <div className="cx-subpage-hero-inner">
          <span className="cx-eyebrow light">LEGAL</span>
          <h1>
            Terms of{' '}
            <span className="cx-it">Service.</span>
          </h1>
          <p>General terms governing the use of the {COMPANY_INFO.name} website.</p>
        </div>
      </section>

      <section className="cx-section" style={{ maxWidth: 900 }}>
        <h2>Scope &amp; Engagement</h2>
        <p>
          Information presented on this website describes the software engineering, mobile, cloud,
          cybersecurity, AI/ML and analytics services offered by {COMPANY_INFO.name}. All
          commercial engagements are governed by mutually executed project agreements and statements
          of work.
        </p>
        <h2>Intellectual Property</h2>
        <p>
          All CoxFuture trademarks, logos and original content on this website remain the property
          of {COMPANY_INFO.name}.
        </p>
        <h2>Contact</h2>
        <p>
          Questions regarding these terms may be sent to{' '}
          <a href={`mailto:${COMPANY_INFO.email}`} style={{ color: 'var(--purple-primary)', fontWeight: 600 }}>
            {COMPANY_INFO.email}
          </a>
          .
        </p>
      </section>
    </main>
  );
}

const OPEN_ROLES = [
  'Backend Engineer',
  'Flutter Developer',
  'UI/UX Designer',
  'DevOps Engineer',
  'QA Engineer',
  'Product Manager',
];

export function Careers() {
  return (
    <main id="main-content" className="cx-page">
      <section className="cx-subpage-hero">
        <div className="cx-subpage-hero-inner">
          <span className="cx-eyebrow light">CAREERS AT COXFUTURE</span>
          <h1>
            Build the Future{' '}
            <span className="cx-it">With CoxFuture.</span>
          </h1>
          <p>
            We&apos;re always looking for sharp engineers, thoughtful designers and product-minded
            people who care about what they build.
          </p>
        </div>
      </section>

      <section className="cx-section">
        <div className="cx-head">
          <div>
            <span className="cx-eyebrow">OPEN ROLES · NOIDA</span>
            <h2 className="cx-h2">
              Build With Us in
              <span className="cx-it">Sector 63, Noida.</span>
            </h2>
          </div>
          <Button to="/contact" variant="primary" size="md" showArrow>
            Apply via Contact
          </Button>
        </div>

        <div className="cx-industries-grid">
          {OPEN_ROLES.map((role, idx) => (
            <article key={role} className="cx-ind-card">
              <div className="cx-ind-top">
                <span className="cx-ind-num">0{idx + 1}</span>
              </div>
              <h3>{role}</h3>
              <p>Full-time · Noida, Uttar Pradesh · Collaborate on web, mobile &amp; AI products.</p>
              <a href={`mailto:${COMPANY_INFO.email}?subject=Application: ${encodeURIComponent(role)}`} className="cx-ind-link">
                Email Resume →
              </a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
