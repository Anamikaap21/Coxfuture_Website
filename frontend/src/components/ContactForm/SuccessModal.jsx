import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X, MessageCircle, ArrowRight } from 'lucide-react';
import { buildWhatsAppChatUrl } from '../../services/api';

export default function SuccessModal({ open, enquiryData, onClose }) {
  const whatsappUrl = buildWhatsAppChatUrl(enquiryData || {});

  useEffect(() => {
    if (!open) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cx-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cx-enquiry-success-title"
        >
          <motion.div
            className="cx-modal-card"
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="cx-modal-glow" aria-hidden="true" />

            <button
              type="button"
              className="cx-modal-close"
              onClick={onClose}
              aria-label="Close confirmation popup"
            >
              <X size={18} />
            </button>

            <div className="cx-modal-icon" aria-hidden="true">
              <CheckCircle2 size={34} />
            </div>

            <span className="cx-modal-kicker">ENQUIRY RECEIVED</span>
            <h3 id="cx-enquiry-success-title" className="cx-modal-title">
              Thank you for connecting with CoxFuture! Your enquiry has been successfully submitted.
            </h3>
            <p className="cx-modal-sub">Our team will get in touch with you soon.</p>

            {enquiryData?.id && (
              <div className="cx-modal-meta">
                <div>
                  <span>Reference ID</span>
                  <strong>{enquiryData.id}</strong>
                </div>
                {enquiryData.interestedIn && (
                  <div>
                    <span>Service</span>
                    <strong>{enquiryData.interestedIn}</strong>
                  </div>
                )}
              </div>
            )}

            <div className="cx-modal-actions">
              <button type="button" className="cx-modal-btn-primary" onClick={onClose}>
                <span>Done</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cx-modal-btn-wa"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
