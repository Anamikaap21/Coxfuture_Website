import { Link } from 'react-router';
import { ArrowUp, MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import { COMPANY_INFO } from '../../data/company';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="cx-footer">
      <div className="cx-footer-inner">
        <div className="cx-footer-top">
          <div className="cx-footer-brand">
            <Link
              to="/"
              onClick={scrollToTop}
              className="cx-footer-logo-box"
              aria-label="CoxFuture Home"
            >
              <img
                src={COMPANY_INFO.logo}
                alt="CoxFuture Technologies"
                width="392"
                height="102"
              />
            </Link>
            <p className="cx-footer-desc">
              {COMPANY_INFO.tagline} Custom software, web applications, mobile apps, cloud,
              cybersecurity, and AI solutions engineered in Noida for growing businesses
              worldwide.
            </p>
            <div className="cx-footer-socials">
              {COMPANY_INFO.socials.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cx-social-pill"
                >
                  <span>{soc.name}</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              ))}
            </div>
            <div className="cx-footer-badges" role="group" aria-label="Company certifications">
              <a
                href="https://businessfirms.co/company/coxfuture-technologies-pvt-ltd"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BusinessFirms certified company profile"
                className="cx-businessfirms-badge"
              >
                <img
                  src="https://businessfirms.co/images/bfirms-certified.png"
                  alt="BusinessFirms certified company badge"
                  width="200"
                  height="220"
                  loading="lazy"
                />
              </a>
            </div>
          </div>

          <div className="cx-footer-cols">
            <div className="cx-footer-col">
              <h4>COMPANY</h4>
              <ul>
                <li>
                  <Link to="/about">About Us</Link>
                </li>
                <li>
                  <Link to="/careers">Careers</Link>
                </li>
                <li>
                  <Link to="/portfolio">Portfolio</Link>
                </li>
                <li>
                  <Link to="/contact">Contact Us</Link>
                </li>
              </ul>
            </div>

            <div className="cx-footer-col">
              <h4>SERVICES</h4>
              <ul>
                <li>
                  <Link to="/services/custom-software-development">
                    Custom Software Development
                  </Link>
                </li>
                <li>
                  <Link to="/services/web-development">Web Development</Link>
                </li>
                <li>
                  <Link to="/services/mobile-app-development">Mobile App Development</Link>
                </li>
                <li>
                  <Link to="/services/ai-machine-learning">AI &amp; Machine Learning</Link>
                </li>
                <li>
                  <Link to="/services/cloud-solutions">Cloud Solutions</Link>
                </li>
                <li>
                  <Link to="/services/cybersecurity">Cybersecurity</Link>
                </li>
                <li>
                  <Link to="/services/data-analytics">Data Analytics</Link>
                </li>
              </ul>
            </div>

            <div className="cx-footer-col">
              <h4>INDUSTRIES</h4>
              <ul>
                <li>
                  <Link to="/industries#healthcare">Healthcare</Link>
                </li>
                <li>
                  <Link to="/industries#education">Education</Link>
                </li>
                <li>
                  <Link to="/industries#e-commerce">E-Commerce</Link>
                </li>
                <li>
                  <Link to="/industries#real-estate">Real Estate</Link>
                </li>
                <li>
                  <Link to="/industries#finance-fintech">Finance &amp; FinTech</Link>
                </li>
                <li>
                  <Link to="/industries#logistics-transportation">Logistics</Link>
                </li>
              </ul>
            </div>

            <div className="cx-footer-col">
              <h4>CONTACT INFO</h4>
              <ul className="cx-footer-contact">
                <li>
                  <MapPin size={15} className="cx-fc-icon" aria-hidden="true" />
                  <span>
                    {COMPANY_INFO.name}
                    <br />
                    {COMPANY_INFO.address.line1}, {COMPANY_INFO.address.line2}
                  </span>
                </li>
                <li>
                  <Phone size={15} className="cx-fc-icon" aria-hidden="true" />
                  <span>
                    <a href={`tel:${COMPANY_INFO.phones[0].replace(/\s+/g, '')}`}>
                      {COMPANY_INFO.phones[0]}
                    </a>
                    <br />
                    <a href={`tel:${COMPANY_INFO.phones[1].replace(/\s+/g, '')}`}>
                      {COMPANY_INFO.phones[1]}
                    </a>
                  </span>
                </li>
                <li>
                  <Mail size={15} className="cx-fc-icon" aria-hidden="true" />
                  <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
                </li>
                <li>
                  <a
                    href={COMPANY_INFO.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cx-maps-link"
                  >
                    View on Google Maps <ExternalLink size={12} />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="cx-footer-bottom">
          <p className="cx-copy">© 2026 {COMPANY_INFO.name} All rights reserved.</p>
          <div className="cx-footer-legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-of-service">Terms of Service</Link>
            <button type="button" onClick={scrollToTop} className="cx-foot-top">
              Back to Top <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
