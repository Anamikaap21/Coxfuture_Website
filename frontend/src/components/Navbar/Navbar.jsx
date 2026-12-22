import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X, ArrowRight, Phone, Mail } from 'lucide-react';
import { COMPANY_INFO } from '../../data/company';
import { PRIORITIZED_SERVICES } from '../../data/services';
import { INDUSTRIES } from '../../data/industries';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import './Navbar.css';

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const { scrolled, scrollProgress } = useScrollPosition(20);
  const location = useLocation();
  const navRef = useRef(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileAccordion(null);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const toggleMenu = (key) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  const handleHomeClick = () => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileAccordion(null);
    window.scrollTo({ top: 0, behavior: location.pathname === '/' ? 'smooth' : 'auto' });
  };

  return (
    <header ref={navRef} className={`cx-header ${scrolled ? 'is-scrolled' : ''}`}>
      <a href="#main-content" className="cx-skip-link">
        Skip to content
      </a>

      <div className="cx-nav-shell">
        <div className="cx-nav-inner">
          <Link
            to="/"
            onClick={handleHomeClick}
            className="cx-brand"
            aria-label="CoxFuture Technologies Home"
          >
            <img
              src={COMPANY_INFO.logo}
              alt="CoxFuture Technologies"
              width="165"
              height="43"
              className="cx-brand-img"
            />
          </Link>

          <nav className="cx-nav-links" aria-label="Main navigation">
            <ul>
              <li>
                <Link
                  to="/"
                  onClick={handleHomeClick}
                  aria-current={location.pathname === '/' ? 'page' : undefined}
                  className={`cx-nav-link ${location.pathname === '/' ? 'is-active' : ''}`}
                >
                  Home
                </Link>
              </li>

              <li
                className="cx-nav-item"
                onMouseEnter={() => setOpenMenu('services')}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  className={`cx-nav-btn ${openMenu === 'services' ? 'is-active' : ''}`}
                  aria-expanded={openMenu === 'services'}
                  onClick={() => toggleMenu('services')}
                >
                  <span>Services</span>
                  <ChevronDown size={14} className="cx-chevron" aria-hidden="true" />
                </button>

                <AnimatePresence>
                  {openMenu === 'services' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="cx-mega-menu"
                    >
                      <div className="cx-mega-grid">
                        {PRIORITIZED_SERVICES.map((svc) => (
                          <Link
                            key={svc.slug}
                            to={`/services/${svc.slug}`}
                            className="cx-mega-card"
                          >
                            <span className="cx-mega-num">{svc.number}</span>
                            <div>
                              <strong>{svc.title}</strong>
                              <p>{svc.subServices.join(' · ')}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <div className="cx-mega-footer">
                        <Link to="/services" className="cx-mega-all">
                          Explore all services <ArrowRight size={14} />
                        </Link>
                        <span className="cx-mega-meta">
                          <Mail size={13} /> {COMPANY_INFO.email}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              <li
                className="cx-nav-item"
                onMouseEnter={() => setOpenMenu('industries')}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  className={`cx-nav-btn ${openMenu === 'industries' ? 'is-active' : ''}`}
                  aria-expanded={openMenu === 'industries'}
                  onClick={() => toggleMenu('industries')}
                >
                  <span>Industries</span>
                  <ChevronDown size={14} className="cx-chevron" aria-hidden="true" />
                </button>

                <AnimatePresence>
                  {openMenu === 'industries' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="cx-mega-menu cx-mega-industries"
                    >
                      <div className="cx-mega-grid cx-mega-grid-4">
                        {INDUSTRIES.map((ind) => (
                          <Link
                            key={ind.slug}
                            to={`/industries/${ind.slug}`}
                            className="cx-mega-card"
                          >
                            <span className="cx-mega-num">{ind.number}</span>
                            <div>
                              <strong>{ind.name}</strong>
                              <p>Tailored digital solutions</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <div className="cx-mega-footer">
                        <Link to="/industries" className="cx-mega-all">
                          View all industries <ArrowRight size={14} />
                        </Link>
                        <span className="cx-mega-meta">
                          <Phone size={13} /> {COMPANY_INFO.phones[0]}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              <li>
                <NavLink
                  to="/about"
                  className={({ isActive }) => `cx-nav-link ${isActive ? 'is-active' : ''}`}
                >
                  About Us
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/portfolio"
                  className={({ isActive }) => `cx-nav-link ${isActive ? 'is-active' : ''}`}
                >
                  Portfolio
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/contact"
                  className={({ isActive }) => `cx-nav-link ${isActive ? 'is-active' : ''}`}
                >
                  Contact Us
                </NavLink>
              </li>
            </ul>
          </nav>

          <div className="cx-nav-actions">
            <Link to="/contact" className="cx-nav-cta">
              <span>Let&apos;s Talk</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>

            <button
              type="button"
              className="cx-burger"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <span className="cx-scroll-track" aria-hidden="true">
          <span className="cx-scroll-fill" style={{ width: `${scrollProgress}%` }} />
        </span>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="cx-mobile-drawer"
          >
            <div className="cx-mobile-inner">
              <Link
                to="/"
                onClick={handleHomeClick}
                aria-current={location.pathname === '/' ? 'page' : undefined}
                className={`cx-mobile-link ${location.pathname === '/' ? 'is-active' : ''}`}
              >
                Home
              </Link>

              <div className="cx-mobile-group">
                <button
                  type="button"
                  className="cx-mobile-acc"
                  onClick={() =>
                    setMobileAccordion((p) => (p === 'services' ? null : 'services'))
                  }
                  aria-expanded={mobileAccordion === 'services'}
                >
                  <span>Services</span>
                  <ChevronDown
                    size={18}
                    className={mobileAccordion === 'services' ? 'is-rotated' : ''}
                  />
                </button>
                <AnimatePresence>
                  {mobileAccordion === 'services' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="cx-mobile-sub"
                    >
                      <Link to="/services" className="cx-mobile-sub-all">
                        All Services
                      </Link>
                      {PRIORITIZED_SERVICES.map((svc) => (
                        <Link key={svc.slug} to={`/services/${svc.slug}`}>
                          {svc.number} · {svc.title}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="cx-mobile-group">
                <button
                  type="button"
                  className="cx-mobile-acc"
                  onClick={() =>
                    setMobileAccordion((p) => (p === 'industries' ? null : 'industries'))
                  }
                  aria-expanded={mobileAccordion === 'industries'}
                >
                  <span>Industries</span>
                  <ChevronDown
                    size={18}
                    className={mobileAccordion === 'industries' ? 'is-rotated' : ''}
                  />
                </button>
                <AnimatePresence>
                  {mobileAccordion === 'industries' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="cx-mobile-sub"
                    >
                      <Link to="/industries" className="cx-mobile-sub-all">
                        All Industries
                      </Link>
                      {INDUSTRIES.map((ind) => (
                        <Link key={ind.slug} to={`/industries/${ind.slug}`}>
                          {ind.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link to="/about" className="cx-mobile-link">
                About Us
              </Link>
              <Link to="/portfolio" className="cx-mobile-link">
                Portfolio
              </Link>
              <Link to="/contact" className="cx-mobile-link">
                Contact Us
              </Link>

              <div className="cx-mobile-foot">
                <Link to="/contact" className="cx-mobile-cta">
                  Let&apos;s Talk <ArrowRight size={16} />
                </Link>
                <p>
                  <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a> ·{' '}
                  <a href={`tel:${COMPANY_INFO.phones[0].replace(/\s+/g, '')}`}>
                    {COMPANY_INFO.phones[0]}
                  </a>
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
