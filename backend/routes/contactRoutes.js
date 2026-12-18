import express from 'express';
import { createContactEnquiry } from '../controllers/contactController.js';
import {
  contactRateLimiter,
  honeypotCheck,
  sanitizeContactInput,
} from '../middleware/contactSecurity.js';

const router = express.Router();

router.post(
  '/',
  contactRateLimiter,
  sanitizeContactInput,
  honeypotCheck,
  createContactEnquiry
);

export default router;
