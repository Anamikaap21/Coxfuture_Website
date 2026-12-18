/**
 * Future-ready WhatsApp notification service stub.
 * Kept modular and decoupled from contactController so an official
 * provider integration can be plugged in later without rewriting routes.
 */
export async function dispatchWhatsAppEnquiryAlert(_enquiry) {
  const enabled = Boolean(process.env.WHATSAPP_API_ENABLED === 'true' && process.env.WHATSAPP_API_TOKEN);

  if (!enabled) {
    return {
      sent: false,
      configured: false,
      reason: 'Automated WhatsApp notification service not enabled.',
    };
  }

  return {
    sent: false,
    configured: true,
    reason: 'WhatsApp provider transport not yet implemented.',
  };
}
