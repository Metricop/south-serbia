import { Resend } from 'resend';

if (!process.env.RESEND_API_KEY) {
  console.warn('Warning: RESEND_API_KEY is not set. Emails will not be sent.');
}

export const resend = new Resend(process.env.RESEND_API_KEY);

export const EMAIL_CONFIG = {
  from: 'SOUTH Serbia <noreply@infinetcode.se>',
  adminEmail: 'info@metricop.com',
  replyTo: 'info@metricop.com',
};
