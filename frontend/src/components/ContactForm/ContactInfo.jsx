import { Mail, Phone, MapPin, Clock, ExternalLink, MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../../data/company';
import { buildWhatsAppChatUrl } from '../../services/api';

export default function ContactInfo() {
  const whatsappUrl = buildWhatsAppChatUrl();

  return (
    <aside className="cx-cinfo-panel" aria-label="CoxFuture contact details">
      <div className="cx-cinfo-glow" aria-hidden="true" />

      <div className="cx-cinfo-top">
        <span className="cx-eyebrow light">COXFUTURE TECHNOLOGIES</span>
        <h2>Let&apos;s Discuss Your Project</h2>
        <p className="cx-cinfo-lead">
          Have an idea, a business challenge, or a digital product in mind? Tell us what
          you&apos;re looking to build. Our team will get in touch to discuss how CoxFuture can help
          turn your vision into reality.
        </p>
      </div>

      <div className="cx-cinfo-cards">
        <a href={`mailto:${COMPANY_INFO.email}`} className="cx-cinfo-item">
          <span className="cx-cinfo-icon" aria-hidden="true">
            <Mail size={18} />
          </span>
          <div className="cx-cinfo-body">
            <strong>Email Us</strong>
            <span className="cx-cinfo-value">{COMPANY_INFO.email}</span>
            <span className="cx-cinfo-hint">Click to compose an email</span>
          </div>
        </a>

        <div className="cx-cinfo-item">
          <span className="cx-cinfo-icon" aria-hidden="true">
            <Phone size={18} />
          </span>
          <div className="cx-cinfo-body">
            <strong>Call Directly</strong>
            <div className="cx-cinfo-phones">
              <a href={`tel:${COMPANY_INFO.phones[0].replace(/\s+/g, '')}`}>
                {COMPANY_INFO.phones[0]}
              </a>
              <a href={`tel:${COMPANY_INFO.phones[1].replace(/\s+/g, '')}`}>
                {COMPANY_INFO.phones[1]}
              </a>
            </div>
            <span className="cx-cinfo-hint">Mon – Sat, 10 AM – 7 PM IST</span>
          </div>
        </div>

        <a
          href={COMPANY_INFO.address.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="cx-cinfo-item"
        >
          <span className="cx-cinfo-icon" aria-hidden="true">
            <MapPin size={18} />
          </span>
          <div className="cx-cinfo-body">
            <strong>Office Address</strong>
            <span className="cx-cinfo-value">{COMPANY_INFO.address.full}.</span>
            <span className="cx-cinfo-maps">
              Open in Google Maps <ExternalLink size={13} aria-hidden="true" />
            </span>
          </div>
        </a>

        <div className="cx-cinfo-item is-static">
          <span className="cx-cinfo-icon" aria-hidden="true">
            <Clock size={18} />
          </span>
          <div className="cx-cinfo-body">
            <strong>Business Hours</strong>
            <span className="cx-cinfo-value">{COMPANY_INFO.hours.weekdays}</span>
            <span className="cx-cinfo-hint">{COMPANY_INFO.hours.sunday}</span>
          </div>
        </div>
      </div>

      {whatsappUrl && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="cx-cinfo-wa"
        >
          <MessageCircle size={18} aria-hidden="true" />
          <span>Chat on WhatsApp</span>
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      )}
    </aside>
  );
}
