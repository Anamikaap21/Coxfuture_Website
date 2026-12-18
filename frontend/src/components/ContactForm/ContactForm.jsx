import { useState } from 'react';
import { ArrowRight, AlertCircle, Loader2, ChevronDown } from 'lucide-react';
import {
  INTERESTED_IN_OPTIONS,
  PROJECT_BUDGET_OPTIONS,
  EMAIL_REGEX,
  NAME_CHARS_REGEX,
  normalizeIndianMobile,
  mapDefaultServiceToInterest,
} from '../../data/contactOptions';
import { submitContactEnquiry } from '../../services/api';
import SuccessModal from './SuccessModal';
import './ContactForm.css';

const DESCRIPTION_MIN = 20;
const DESCRIPTION_MAX = 3000;

function createInitialValues(defaultService) {
  return {
    fullName: '',
    mobileNumber: '',
    email: '',
    companyName: '',
    interestedIn: mapDefaultServiceToInterest(defaultService),
    projectBudget: '',
    projectDescription: '',
    website: '',
  };
}

export default function ContactForm({ defaultService = '', sourcePage = 'contact-page' }) {
  const [form, setForm] = useState(() => createInitialValues(defaultService));
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [errorBanner, setErrorBanner] = useState('');
  const [submittedEnquiry, setSubmittedEnquiry] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const validateField = (name, rawValue) => {
    const val = typeof rawValue === 'string' ? rawValue.trim() : '';
    switch (name) {
      case 'fullName':
        if (!val || val.length < 2) {
          return 'Please enter your full name (minimum 2 characters).';
        }
        if (val.length > 100) {
          return 'Full name cannot exceed 100 characters.';
        }
        if (!NAME_CHARS_REGEX.test(val)) {
          return 'Full name can only include letters, spaces, dots, hyphens, or apostrophes.';
        }
        return '';
      case 'mobileNumber':
        if (!val) {
          return 'Please enter your mobile number.';
        }
        if (!normalizeIndianMobile(val)) {
          return 'Enter a valid 10-digit Indian mobile number (with or without +91).';
        }
        return '';
      case 'email':
        if (!val || !EMAIL_REGEX.test(val)) {
          return 'Please enter a valid email address.';
        }
        return '';
      case 'companyName':
        if (val.length > 150) {
          return 'Company name cannot exceed 150 characters.';
        }
        return '';
      case 'interestedIn':
        if (!val || !INTERESTED_IN_OPTIONS.includes(val)) {
          return 'Please select what you are interested in.';
        }
        return '';
      case 'projectBudget':
        if (!val || !PROJECT_BUDGET_OPTIONS.includes(val)) {
          return 'Please select your estimated project budget.';
        }
        return '';
      case 'projectDescription':
        if (!val || val.length < DESCRIPTION_MIN) {
          return `Please describe your project (minimum ${DESCRIPTION_MIN} characters).`;
        }
        if (val.length > DESCRIPTION_MAX) {
          return `Project description cannot exceed ${DESCRIPTION_MAX} characters.`;
        }
        return '';
      default:
        return '';
    }
  };

  const validateAll = () => {
    const fieldsToCheck = [
      'fullName',
      'mobileNumber',
      'email',
      'companyName',
      'interestedIn',
      'projectBudget',
      'projectDescription',
    ];
    const nextErrors = {};
    fieldsToCheck.forEach((field) => {
      const msg = validateField(field, form[field]);
      if (msg) nextErrors[field] = msg;
    });
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      const err = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
    if (errorBanner) {
      setErrorBanner('');
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (name === 'website') return;
    if (value.trim().length > 0 || errors[name]) {
      const err = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    if (!validateAll()) {
      setErrorBanner('Please review and fix the highlighted fields below.');
      return;
    }

    const normalizedMobile = normalizeIndianMobile(form.mobileNumber);
    if (!normalizedMobile) {
      setErrors((prev) => ({
        ...prev,
        mobileNumber: 'Enter a valid 10-digit Indian mobile number (with or without +91).',
      }));
      return;
    }

    setSubmitting(true);
    setErrorBanner('');

    try {
      const result = await submitContactEnquiry({
        fullName: form.fullName.trim(),
        mobileNumber: normalizedMobile,
        email: form.email.trim(),
        companyName: form.companyName.trim(),
        interestedIn: form.interestedIn,
        projectBudget: form.projectBudget,
        projectDescription: form.projectDescription.trim(),
        sourcePage,
        website: form.website,
      });

      if (!result?.success) {
        throw new Error(result?.message || 'Unable to save your enquiry right now.');
      }

      setSubmittedEnquiry(result.data || { interestedIn: form.interestedIn });
      setModalOpen(true);
      setForm(createInitialValues(defaultService));
      setErrors({});
    } catch (error) {
      if (error.errors) {
        setErrors(error.errors);
      }
      setErrorBanner(
        error.message ||
          'Could not connect to the server. Please check your connection and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const descriptionLength = form.projectDescription.trim().length;

  return (
    <>
      <form className="cx-contact-form" onSubmit={handleSubmit} noValidate>
        {/* Honeypot anti-spam trap */}
        <div className="cx-honeypot" aria-hidden="true">
          <label htmlFor={`cx-website-${sourcePage}`}>Website</label>
          <input
            id={`cx-website-${sourcePage}`}
            type="text"
            name="website"
            value={form.website}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="cx-form-grid">
          <div className="cx-field">
            <label htmlFor={`cx-fullName-${sourcePage}`}>
              Full Name <span aria-hidden="true">*</span>
            </label>
            <input
              id={`cx-fullName-${sourcePage}`}
              type="text"
              name="fullName"
              placeholder="e.g. Aarav Verma"
              maxLength={100}
              value={form.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.fullName)}
              disabled={submitting}
              required
            />
            {errors.fullName && <span className="cx-field-error">{errors.fullName}</span>}
          </div>

          <div className="cx-field">
            <label htmlFor={`cx-mobile-${sourcePage}`}>
              Mobile Number <span aria-hidden="true">*</span>
            </label>
            <input
              id={`cx-mobile-${sourcePage}`}
              type="tel"
              name="mobileNumber"
              placeholder="+91 98765 43210"
              maxLength={18}
              value={form.mobileNumber}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.mobileNumber)}
              disabled={submitting}
              required
            />
            {errors.mobileNumber && <span className="cx-field-error">{errors.mobileNumber}</span>}
          </div>

          <div className="cx-field">
            <label htmlFor={`cx-email-${sourcePage}`}>
              Email Address <span aria-hidden="true">*</span>
            </label>
            <input
              id={`cx-email-${sourcePage}`}
              type="email"
              name="email"
              placeholder="you@company.com"
              maxLength={160}
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.email)}
              disabled={submitting}
              required
            />
            {errors.email && <span className="cx-field-error">{errors.email}</span>}
          </div>

          <div className="cx-field">
            <label htmlFor={`cx-company-${sourcePage}`}>
              Company Name <small className="cx-field-opt">(Optional)</small>
            </label>
            <input
              id={`cx-company-${sourcePage}`}
              type="text"
              name="companyName"
              placeholder="Your company or startup"
              maxLength={150}
              value={form.companyName}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.companyName)}
              disabled={submitting}
            />
            {errors.companyName && <span className="cx-field-error">{errors.companyName}</span>}
          </div>

          <div className="cx-field">
            <label htmlFor={`cx-interest-${sourcePage}`}>
              Interested In <span aria-hidden="true">*</span>
            </label>
            <div className="cx-select-wrap">
              <select
                id={`cx-interest-${sourcePage}`}
                name="interestedIn"
                value={form.interestedIn}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.interestedIn)}
                disabled={submitting}
                required
              >
                <option value="">Select a service</option>
                {INTERESTED_IN_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown size={17} className="cx-select-chevron" aria-hidden="true" />
            </div>
            {errors.interestedIn && <span className="cx-field-error">{errors.interestedIn}</span>}
          </div>

          <div className="cx-field">
            <label htmlFor={`cx-budget-${sourcePage}`}>
              Project Budget <span aria-hidden="true">*</span>
            </label>
            <div className="cx-select-wrap">
              <select
                id={`cx-budget-${sourcePage}`}
                name="projectBudget"
                value={form.projectBudget}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.projectBudget)}
                disabled={submitting}
                required
              >
                <option value="">Select estimated budget</option>
                {PROJECT_BUDGET_OPTIONS.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
              <ChevronDown size={17} className="cx-select-chevron" aria-hidden="true" />
            </div>
            {errors.projectBudget && (
              <span className="cx-field-error">{errors.projectBudget}</span>
            )}
          </div>
        </div>

        <div className="cx-field">
          <div className="cx-field-label-row">
            <label htmlFor={`cx-desc-${sourcePage}`}>
              Project Description <span aria-hidden="true">*</span>
            </label>
            <span
              className={`cx-char-counter ${
                descriptionLength > DESCRIPTION_MAX || (descriptionLength > 0 && descriptionLength < DESCRIPTION_MIN)
                  ? 'is-warn'
                  : descriptionLength >= DESCRIPTION_MIN
                  ? 'is-ready'
                  : ''
              }`}
            >
              {descriptionLength} / {DESCRIPTION_MAX} chars
            </span>
          </div>
          <textarea
            id={`cx-desc-${sourcePage}`}
            name="projectDescription"
            rows={5}
            maxLength={DESCRIPTION_MAX}
            placeholder="Share your goals, key features, timeline, and any technical preferences (min. 20 characters)..."
            value={form.projectDescription}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.projectDescription)}
            disabled={submitting}
            required
          />
          {errors.projectDescription && (
            <span className="cx-field-error">{errors.projectDescription}</span>
          )}
        </div>

        {errorBanner && (
          <div className="cx-form-alert is-error" role="alert" aria-live="polite">
            <AlertCircle size={18} aria-hidden="true" />
            <span>{errorBanner}</span>
          </div>
        )}

        <button type="submit" className="cx-submit-btn" disabled={submitting}>
          {submitting ? (
            <>
              <Loader2 size={18} className="cx-spin" aria-hidden="true" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <span>Send Enquiry</span>
              <ArrowRight size={17} aria-hidden="true" />
            </>
          )}
        </button>
      </form>

      <SuccessModal
        open={modalOpen}
        enquiryData={submittedEnquiry}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
