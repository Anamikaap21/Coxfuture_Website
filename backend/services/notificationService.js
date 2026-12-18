import { sendAdminEnquiryEmail } from './emailService.js';
import { dispatchWhatsAppEnquiryAlert } from './whatsappService.js';

/**
 * Runs post-persistence enquiry notifications cleanly without failing
 * an already saved MongoDB enquiry if an external channel errors.
 */
export async function dispatchEnquiryNotifications(enquiry) {
  const [emailResult, whatsappResult] = await Promise.all([
    sendAdminEnquiryEmail(enquiry).catch(() => ({
      sent: false,
      configured: false,
      reason: 'Email service error.',
    })),
    dispatchWhatsAppEnquiryAlert(enquiry).catch(() => ({
      sent: false,
      configured: false,
      reason: 'WhatsApp service error.',
    })),
  ]);

  return {
    email: emailResult,
    whatsapp: whatsappResult,
  };
}
