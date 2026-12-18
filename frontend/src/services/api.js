const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/**
 * Sends a validated project enquiry payload to the Express backend.
 */
export async function submitContactEnquiry(payload) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(`${API_BASE_URL}/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    let data = null;
    try {
      data = await response.json();
    } catch {
      data = null;
    }

    if (!response.ok) {
      const err = new Error(
        data?.message || 'Unable to submit your enquiry right now. Please try again.'
      );
      err.status = response.status;
      err.errors = data?.errors || null;
      throw err;
    }

    return data;
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error('Request timed out. Please check your connection and try again.');
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Builds a pre-filled WhatsApp click-to-chat URL ONLY when a verified
 * WhatsApp number is configured via VITE_WHATSAPP_NUMBER.
 */
export function buildWhatsAppChatUrl(summary = {}) {
  const rawNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '';
  const digits = rawNumber.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) {
    return null;
  }

  const lines = [
    'Hello CoxFuture Technologies, I would like to discuss a project.',
    summary.fullName ? `Name: ${summary.fullName}` : null,
    summary.interestedIn ? `Interested In: ${summary.interestedIn}` : null,
    summary.projectBudget ? `Estimated Budget: ${summary.projectBudget}` : null,
    summary.id ? `Enquiry Reference: ${summary.id}` : null,
  ].filter(Boolean);

  return `https://wa.me/${digits}?text=${encodeURIComponent(lines.join('\n'))}`;
}
