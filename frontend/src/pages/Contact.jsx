import { motion } from 'framer-motion';
import ContactForm from '../components/ContactForm/ContactForm';
import ContactInfo from '../components/ContactForm/ContactInfo';
import './Contact.css';

export default function Contact() {
  return (
    <main id="main-content" className="cx-page">
      <section className="cx-subpage-hero cx-contact-hero">
        <div className="cx-subpage-hero-inner">
          <span className="cx-eyebrow light">CONTACT COXFUTURE TECHNOLOGIES</span>
          <h1>
            Contact CoxFuture Technologies{' '}
            <span className="cx-it">in Noida.</span>
          </h1>
          <p>
            Share your project goals with our Noida-based team. CoxFuture accepts website and app
            development enquiries from across India and internationally, along with SEO and Meta Ads
            enquiries.
          </p>
        </div>
      </section>

      <section className="cx-band cx-band-grey cx-contact-band" aria-label="Contact enquiry section">
        <div className="cx-container">
          <div className="cx-contact-split">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <ContactInfo />
            </motion.div>

            <motion.div
              className="cx-contact-panel-right"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="cx-contact-form-head">
                <span className="cx-eyebrow">PROJECT ENQUIRY FORM</span>
                <h3>Tell Us About Your Project</h3>
                <p>
                  Fill out the details below so we can understand your requirements, budget range,
                  and goals before our first call.
                </p>
              </div>
              <ContactForm sourcePage="contact-page" />
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
