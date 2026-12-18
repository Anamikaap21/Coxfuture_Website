const ALLOWED_BODY_FIELDS = new Set([
  'fullName',
  'mobileNumber',
  'email',
  'companyName',
  'interestedIn',
  'projectBudget',
  'projectDescription',
  'sourcePage',
  'website',
]);

const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;
const requestHits = new Map();

function stripDangerousOperators(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
    return {};
  }
  const clean = {};
  for (const [key, value] of Object.entries(obj)) {
    if (key.startsWith('$') || key.includes('.') || key === '__proto__' || key === 'constructor') {
      continue;
    }
    if (!ALLOWED_BODY_FIELDS.has(key)) {
      continue;
    }
    if (typeof value === 'string') {
      clean[key] = value;
    }
  }
  return clean;
}

/**
 * Prevents NoSQL operator injection and rejects unexpected payload shapes.
 */
export function sanitizeContactInput(req, res, next) {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid request payload.',
    });
  }

  const approxBytes = Buffer.byteLength(JSON.stringify(req.body), 'utf8');
  if (approxBytes > 16 * 1024) {
    return res.status(413).json({
      success: false,
      message: 'Enquiry payload is too large.',
    });
  }

  req.body = stripDangerousOperators(req.body);
  return next();
}

/**
 * Rejects automated spam submissions when the hidden honeypot field is filled.
 */
export function honeypotCheck(req, res, next) {
  const trap = typeof req.body.website === 'string' ? req.body.website.trim() : '';
  if (trap.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Unable to process your submission.',
    });
  }
  delete req.body.website;
  return next();
}

/**
 * Lightweight in-memory IP rate limiter for POST /api/contact.
 */
export function contactRateLimiter(req, res, next) {
  const clientIp = req.ip || req.socket?.remoteAddress || 'unknown';
  const now = Date.now();
  const windowStart = now - RATE_WINDOW_MS;

  const recentHits = (requestHits.get(clientIp) || []).filter((ts) => ts > windowStart);

  if (recentHits.length >= RATE_MAX_REQUESTS) {
    const oldest = recentHits[0];
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_WINDOW_MS - now) / 1000));
    res.set('Retry-After', String(retryAfterSec));
    return res.status(429).json({
      success: false,
      message: 'Too many enquiry requests from this device. Please wait a few minutes and try again.',
    });
  }

  recentHits.push(now);
  requestHits.set(clientIp, recentHits);

  // Periodically prune stale IP keys to avoid unbounded memory growth
  if (requestHits.size > 1000) {
    for (const [ip, hits] of requestHits.entries()) {
      if (hits.every((ts) => ts <= windowStart)) {
        requestHits.delete(ip);
      }
    }
  }

  return next();
}
