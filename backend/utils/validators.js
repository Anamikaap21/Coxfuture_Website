export const INTERESTED_IN_OPTIONS = [
  'Website Development',
  'Mobile App Development',
  'Software Development',
  'UI/UX Design',
  'AI & Machine Learning',
  'Digital Marketing',
  'SEO Services',
  'E-commerce Development',
  'Cloud Solutions',
  'Other',
];

export const PROJECT_BUDGET_OPTIONS = [
  'Below ₹25,000',
  '₹25,000 – ₹50,000',
  '₹50,000 – ₹1,00,000',
  '₹1,00,000 – ₹3,00,000',
  '₹3,00,000 – ₹5,00,000',
  '₹5,00,000 – ₹10,00,000',
  'Above ₹10,00,000',
  'Not Decided Yet',
];

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const NAME_CHARS_REGEX = /^[\p{L}\p{M}\s.'-]+$/u;

/**
 * Normalizes Indian mobile numbers into +91XXXXXXXXXX format.
 * Accepts 10-digit numbers starting with 6-9, or with +91 / 91 / 0 prefix.
 * Returns normalized string or null if invalid.
 */
export function normalizeIndianMobile(raw) {
  if (typeof raw !== 'string') return null;
  const cleaned = raw.trim().replace(/[\s\-()]/g, '');
  if (!/^\+?\d+$/.test(cleaned)) return null;

  let digits = cleaned;
  if (digits.startsWith('+91')) {
    digits = digits.slice(3);
  } else if (digits.startsWith('91') && digits.length === 12) {
    digits = digits.slice(2);
  } else if (digits.startsWith('0') && digits.length === 11) {
    digits = digits.slice(1);
  }

  if (!/^[6-9]\d{9}$/.test(digits)) {
    return null;
  }

  return `+91${digits}`;
}

function cleanString(val) {
  if (typeof val !== 'string') return '';
  return val.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
}

/**
 * Validates and normalizes contact enquiry payloads.
 * Supports full Phase 3 schema with clean error reporting.
 */
export function validateContactPayload(body = {}) {
  const fullName = cleanString(body.fullName);
  const rawMobile = cleanString(body.mobileNumber);
  const email = cleanString(body.email).toLowerCase();
  const companyName = cleanString(body.companyName);
  const interestedIn = cleanString(body.interestedIn);
  const projectBudget = cleanString(body.projectBudget);
  const projectDescription = cleanString(body.projectDescription);
  const sourcePage = cleanString(body.sourcePage) || 'contact-page';

  const errors = {};

  if (!fullName || fullName.length < 2) {
    errors.fullName = 'Please enter your full name (minimum 2 characters).';
  } else if (fullName.length > 100) {
    errors.fullName = 'Full name cannot exceed 100 characters.';
  } else if (!NAME_CHARS_REGEX.test(fullName)) {
    errors.fullName = 'Full name may only contain letters, spaces, dots, hyphens, and apostrophes.';
  }

  const normalizedMobile = normalizeIndianMobile(rawMobile);
  if (!rawMobile) {
    errors.mobileNumber = 'Please enter your mobile number.';
  } else if (!normalizedMobile) {
    errors.mobileNumber =
      'Please enter a valid 10-digit Indian mobile number (with or without +91).';
  }

  if (!email || !EMAIL_REGEX.test(email) || email.length > 160) {
    errors.email = 'Please enter a valid email address.';
  }

  if (companyName.length > 150) {
    errors.companyName = 'Company name cannot exceed 150 characters.';
  }

  if (!interestedIn || !INTERESTED_IN_OPTIONS.includes(interestedIn)) {
    errors.interestedIn = 'Please select a valid service option.';
  }

  if (!projectBudget || !PROJECT_BUDGET_OPTIONS.includes(projectBudget)) {
    errors.projectBudget = 'Please select an estimated project budget range.';
  }

  if (!projectDescription || projectDescription.length < 20) {
    errors.projectDescription = 'Please describe your project (minimum 20 characters).';
  } else if (projectDescription.length > 3000) {
    errors.projectDescription = 'Project description cannot exceed 3000 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      fullName,
      mobileNumber: normalizedMobile || rawMobile,
      email,
      companyName,
      interestedIn,
      projectBudget,
      projectDescription,
      sourcePage: sourcePage.slice(0, 120),
    },
  };
}
