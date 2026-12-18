import mongoose from 'mongoose';
import {
  INTERESTED_IN_OPTIONS,
  PROJECT_BUDGET_OPTIONS,
} from '../utils/validators.js';

const contactSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Full name must be at least 2 characters'],
      maxlength: [100, 'Full name cannot exceed 100 characters'],
    },
    mobileNumber: {
      type: String,
      required: [true, 'Indian mobile number is required'],
      trim: true,
      match: [/^\+91[6-9]\d{9}$/, 'Please enter a valid Indian mobile number'],
      maxlength: [16, 'Mobile number cannot exceed 16 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
      maxlength: [160, 'Email cannot exceed 160 characters'],
    },
    companyName: {
      type: String,
      trim: true,
      default: '',
      maxlength: [150, 'Company name cannot exceed 150 characters'],
    },
    interestedIn: {
      type: String,
      required: [true, 'Please select a service'],
      enum: {
        values: INTERESTED_IN_OPTIONS,
        message: 'Please select a valid service option',
      },
    },
    projectBudget: {
      type: String,
      required: [true, 'Please select a project budget range'],
      enum: {
        values: PROJECT_BUDGET_OPTIONS,
        message: 'Please select a valid project budget option',
      },
    },
    projectDescription: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
      minlength: [20, 'Project description must be at least 20 characters'],
      maxlength: [3000, 'Project description cannot exceed 3000 characters'],
    },
    sourcePage: {
      type: String,
      trim: true,
      default: 'contact-page',
      maxlength: [120, 'Source page cannot exceed 120 characters'],
    },
    status: {
      type: String,
      enum: ['New', 'Reviewed', 'Contacted', 'Archived', 'new', 'reviewed', 'contacted', 'archived'],
      default: 'New',
    },
    // Optional legacy fields retained for backward compatibility with older documents
    name: { type: String, trim: true },
    phone: { type: String, trim: true },
    serviceNeeded: { type: String, trim: true },
    message: { type: String, trim: true },
  },
  {
    timestamps: true,
  }
);

contactSchema.index({ email: 1, mobileNumber: 1, createdAt: -1 });

const Contact = mongoose.model('Contact', contactSchema);

export default Contact;
