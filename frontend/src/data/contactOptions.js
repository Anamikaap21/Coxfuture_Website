export const INTERESTED_IN_OPTIONS = [
  'Website Development',
  'Mobile App Development',
  'Software Development',
  'UI/UX Design',
  'AI & Machine Learning',
  'Digital Marketing',
  'SEO Services',
  'Meta Ads',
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

const SERVICE_ALIAS_MAP = {
  'Custom Software Development': 'Software Development',
  'Web Development': 'Website Development',
  'Cloud Solutions': 'Cloud Solutions',
  'AI & Machine Learning': 'AI & Machine Learning',
  'Mobile App Development': 'Mobile App Development',
  'Website Development': 'Website Development',
  'SEO & Digital Marketing': 'Digital Marketing',
  'Meta Ads': 'Meta Ads',
  Cybersecurity: 'Other',
  'Data Analytics': 'Other',
};

export function mapDefaultServiceToInterest(defaultService = '') {
  if (!defaultService) return '';
  if (INTERESTED_IN_OPTIONS.includes(defaultService)) return defaultService;
  return SERVICE_ALIAS_MAP[defaultService] || '';
}

export const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
export const NAME_CHARS_REGEX = /^[\p{L}\p{M}\s.'-]+$/u;

/**
 * Normalizes an Indian mobile number into +91XXXXXXXXXX or returns null if invalid.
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
