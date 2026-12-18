import Contact from '../models/Contact.js';
import { validateContactPayload } from '../utils/validators.js';
import { dispatchEnquiryNotifications } from '../services/notificationService.js';

/**
 * @desc    Submit a new contact enquiry
 * @route   POST /api/contact
 * @access  Public
 */
export const createContactEnquiry = async (req, res, next) => {
  try {
    const { isValid, errors, sanitized } = validateContactPayload(req.body);

    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed. Please check the highlighted fields.',
        errors,
      });
    }

    // Prevent rapid duplicate submissions within 2 minutes for identical contact & description
    const twoMinutesAgo = new Date(Date.now() - 2 * 60 * 1000);
    const duplicate = await Contact.findOne({
      email: sanitized.email,
      mobileNumber: sanitized.mobileNumber,
      projectDescription: sanitized.projectDescription,
      createdAt: { $gte: twoMinutesAgo },
    }).lean();

    if (duplicate) {
      return res.status(429).json({
        success: false,
        message: 'Your enquiry was already received. Our team will reach out shortly.',
      });
    }

    const enquiry = await Contact.create({
      ...sanitized,
      status: 'New',
    });

    // Trigger post-save notifications without throwing or losing the saved record
    const notifications = await dispatchEnquiryNotifications(enquiry);

    return res.status(201).json({
      success: true,
      message:
        'Thank you for connecting with CoxFuture! Your enquiry has been successfully submitted.',
      data: {
        id: enquiry._id,
        fullName: enquiry.fullName,
        mobileNumber: enquiry.mobileNumber,
        email: enquiry.email,
        companyName: enquiry.companyName,
        interestedIn: enquiry.interestedIn,
        projectBudget: enquiry.projectBudget,
        status: enquiry.status,
        createdAt: enquiry.createdAt,
      },
      notifications: {
        emailSent: Boolean(notifications.email?.sent),
        emailConfigured: Boolean(notifications.email?.configured),
        whatsappSent: Boolean(notifications.whatsapp?.sent),
      },
    });
  } catch (error) {
    return next(error);
  }
};
