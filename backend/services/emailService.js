import nodemailer from 'nodemailer';

const notifiedEnquiryIds = new Set();

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getSmtpConfig() {
  const user = (process.env.SMTP_USER || process.env.EMAIL_USER || '').trim();
  const pass = process.env.SMTP_PASS || process.env.EMAIL_PASS || '';
  const rawHost = (process.env.SMTP_HOST || '').trim();
  const host = rawHost || (user.toLowerCase().endsWith('@gmail.com') ? 'smtp.gmail.com' : '');
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const adminEmail = (process.env.ADMIN_EMAIL || process.env.EMAIL_TO || 'info@coxfuture.com').trim();
  const fromEmail = (process.env.SMTP_FROM || user || adminEmail).trim();

  const missing = [];
  if (!host) missing.push('SMTP_HOST');
  if (!user) missing.push('SMTP_USER');
  if (!pass) missing.push('SMTP_PASS');

  return {
    isConfigured: missing.length === 0,
    missing,
    host,
    port,
    secure,
    user,
    pass,
    adminEmail,
    fromEmail,
  };
}

/**
 * Builds the CoxFuture branded HTML notification email for an enquiry.
 */
export function buildAdminEmailHtml(enquiry) {
  const submittedAt = new Date(enquiry.createdAt || Date.now()).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const cleanPhoneHref = String(enquiry.mobileNumber || '').replace(/[^\d+]/g, '');

  return `
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>New Website Enquiry – ${escapeHtml(enquiry.fullName)} | CoxFuture Technologies</title>
      </head>
      <body style="margin:0;padding:20px 12px;background-color:#f2f0f6;font-family:Inter,'Segoe UI',Arial,sans-serif;color:#292633;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2dce9;">
          <tr>
            <td style="padding:28px 28px 24px;background:linear-gradient(135deg,#351477 0%,#5125b8 62%,#8152f5 100%);color:#ffffff;">
              <p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#eae3ff;">
                CoxFuture Technologies Pvt. Ltd.
              </p>
              <h1 style="margin:0;font-size:24px;font-weight:700;line-height:1.25;color:#ffffff;">
                You Have Received a New Enquiry!
              </h1>
              <p style="margin:8px 0 0;font-size:14px;line-height:1.5;color:#eae3ff;">
                Submitted via the CoxFuture website contact form on ${escapeHtml(submittedAt)} IST.
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:22px 28px 8px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:separate;border-spacing:8px 8px;">
                <tr>
                  <td width="50%" style="background-color:#eae3ff;border:1px solid #d5c7ff;border-radius:12px;padding:14px 16px;vertical-align:top;">
                    <span style="display:block;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#5125b8;">
                      Interested Service
                    </span>
                    <strong style="display:block;margin-top:5px;font-size:15px;color:#292633;">
                      ${escapeHtml(enquiry.interestedIn)}
                    </strong>
                  </td>
                  <td width="50%" style="background-color:#f2f0f6;border:1px solid #e2dce9;border-radius:12px;padding:14px 16px;vertical-align:top;">
                    <span style="display:block;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#5125b8;">
                      Project Budget
                    </span>
                    <strong style="display:block;margin-top:5px;font-size:15px;color:#292633;">
                      ${escapeHtml(enquiry.projectBudget)}
                    </strong>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:12px 28px 8px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #e2dce9;border-radius:12px;overflow:hidden;">
                <tr>
                  <td style="padding:11px 14px;border-bottom:1px solid #e2dce9;color:#514b60;font-size:13px;font-weight:600;width:165px;">
                    Customer Name
                  </td>
                  <td style="padding:11px 14px;border-bottom:1px solid #e2dce9;color:#292633;font-size:14px;font-weight:600;">
                    ${escapeHtml(enquiry.fullName)}
                  </td>
                </tr>
                <tr>
                  <td style="padding:11px 14px;border-bottom:1px solid #e2dce9;color:#514b60;font-size:13px;font-weight:600;">
                    Mobile Number
                  </td>
                  <td style="padding:11px 14px;border-bottom:1px solid #e2dce9;font-size:14px;">
                    <a href="tel:${escapeHtml(cleanPhoneHref)}" style="color:#5125b8;font-weight:600;text-decoration:none;">
                      ${escapeHtml(enquiry.mobileNumber)}
                    </a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:11px 14px;border-bottom:1px solid #e2dce9;color:#514b60;font-size:13px;font-weight:600;">
                    Email Address
                  </td>
                  <td style="padding:11px 14px;border-bottom:1px solid #e2dce9;font-size:14px;">
                    <a href="mailto:${escapeHtml(enquiry.email)}" style="color:#5125b8;font-weight:600;text-decoration:none;">
                      ${escapeHtml(enquiry.email)}
                    </a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:11px 14px;border-bottom:1px solid #e2dce9;color:#514b60;font-size:13px;font-weight:600;">
                    Company Name
                  </td>
                  <td style="padding:11px 14px;border-bottom:1px solid #e2dce9;color:#292633;font-size:14px;">
                    ${escapeHtml(enquiry.companyName || 'Not provided')}
                  </td>
                </tr>
                <tr>
                  <td style="padding:11px 14px;border-bottom:1px solid #e2dce9;color:#514b60;font-size:13px;font-weight:600;">
                    Submitted Date &amp; Time
                  </td>
                  <td style="padding:11px 14px;border-bottom:1px solid #e2dce9;color:#292633;font-size:14px;">
                    ${escapeHtml(submittedAt)} IST
                  </td>
                </tr>
                <tr>
                  <td style="padding:11px 14px;color:#514b60;font-size:13px;font-weight:600;">
                    Enquiry ID
                  </td>
                  <td style="padding:11px 14px;color:#514b60;font-size:12px;font-family:monospace;">
                    ${escapeHtml(String(enquiry._id))}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:16px 28px 28px;">
              <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#5125b8;">
                Project Description
              </p>
              <div style="padding:16px 18px;background-color:#f2f0f6;border-left:4px solid #5125b8;border-radius:10px;font-size:14px;line-height:1.65;color:#292633;white-space:pre-wrap;">${escapeHtml(
                enquiry.projectDescription
              )}</div>
            </td>
          </tr>

          <tr>
            <td style="padding:18px 28px;background-color:#292633;color:#eae3ff;font-size:12px;line-height:1.6;text-align:center;">
              <strong style="color:#ffffff;">CoxFuture Technologies Pvt. Ltd.</strong><br />
              LG-05, Dallas 1 Business Park, H-202, H Block, Sector 63, Noida, Uttar Pradesh 201309<br />
              <a href="mailto:info@coxfuture.com" style="color:#eae3ff;text-decoration:underline;">info@coxfuture.com</a>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;
}

/**
 * Sends an admin notification email for a persisted enquiry.
 * Prevents duplicate notifications per enquiry ID and never throws.
 */
export async function sendAdminEnquiryEmail(enquiry, options = {}) {
  const enquiryId = enquiry?._id ? String(enquiry._id) : null;

  if (enquiryId && notifiedEnquiryIds.has(enquiryId) && !options.allowRetry) {
    console.warn(`[Email] Duplicate notification suppressed for enquiry ${enquiryId}.`);
    return {
      sent: false,
      configured: true,
      duplicateSuppressed: true,
      reason: 'Notification already dispatched for this enquiry.',
    };
  }

  const cfg = getSmtpConfig();

  if (!cfg.isConfigured && !options.transporterOverride) {
    console.warn(
      `[Email] Skipping notification for enquiry ${enquiryId || 'unknown'}: missing SMTP env vars (${cfg.missing.join(', ')}).`
    );
    return {
      sent: false,
      configured: false,
      reason: `SMTP environment variables missing: ${cfg.missing.join(', ')}.`,
    };
  }

  const subject = `New Website Enquiry – ${enquiry.fullName} | CoxFuture Technologies`;
  const submittedAt = new Date(enquiry.createdAt || Date.now()).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  try {
    const transporter =
      options.transporterOverride ||
      nodemailer.createTransport({
        host: cfg.host,
        port: cfg.port,
        secure: cfg.secure,
        auth: {
          user: cfg.user,
          pass: cfg.pass,
        },
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 10000,
      });

    const info = await transporter.sendMail({
      from: `"CoxFuture Website" <${cfg.fromEmail}>`,
      to: cfg.adminEmail,
      replyTo: enquiry.email,
      subject,
      html: buildAdminEmailHtml(enquiry),
      text: [
        'You Have Received a New Enquiry!',
        `Subject: ${subject}`,
        `Enquiry ID: ${enquiryId || 'N/A'}`,
        `Customer Name: ${enquiry.fullName}`,
        `Mobile Number: ${enquiry.mobileNumber}`,
        `Email Address: ${enquiry.email}`,
        `Company Name: ${enquiry.companyName || 'Not provided'}`,
        `Interested Service: ${enquiry.interestedIn}`,
        `Project Budget: ${enquiry.projectBudget}`,
        `Submitted Date & Time: ${submittedAt} IST`,
        '',
        'Project Description:',
        enquiry.projectDescription,
      ].join('\n'),
    });

    if (enquiryId) {
      notifiedEnquiryIds.add(enquiryId);
      if (notifiedEnquiryIds.size > 5000) {
        const firstKey = notifiedEnquiryIds.values().next().value;
        notifiedEnquiryIds.delete(firstKey);
      }
    }

    console.info(
      `[Email] Notification sent to ${cfg.adminEmail} for enquiry ${enquiryId || 'unknown'} (messageId: ${info.messageId || 'n/a'}).`
    );

    return {
      sent: true,
      configured: true,
      recipient: cfg.adminEmail,
      subject,
      messageId: info.messageId,
    };
  } catch (error) {
    console.error(
      `[Email ERROR] Notification delivery failed for enquiry ${enquiryId || 'unknown'}: ${error.message}`
    );
    return {
      sent: false,
      configured: true,
      reason: 'Email delivery failed.',
    };
  }
}
