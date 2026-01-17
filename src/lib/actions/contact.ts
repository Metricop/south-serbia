'use server';

import { resend, EMAIL_CONFIG } from '@/lib/resend';
import { getContactAdminEmail } from '@/lib/emails/admin-emails';
import { getContactAutoReply } from '@/lib/emails/user-emails';

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
}

export interface ContactFormResult {
  success: boolean;
  message: string;
}

export async function submitContactForm(
  data: ContactFormData
): Promise<ContactFormResult> {
  try {
    // Validate required fields
    if (!data.name || !data.email || !data.subject || !data.message) {
      return {
        success: false,
        message: 'Please fill in all required fields.',
      };
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return {
        success: false,
        message: 'Please enter a valid email address.',
      };
    }

    // Log the submission
    console.log('Contact form submission:', {
      ...data,
      timestamp: new Date().toISOString(),
    });

    // Send admin notification email
    const adminEmailResult = await resend.emails.send({
      from: EMAIL_CONFIG.from,
      to: EMAIL_CONFIG.adminEmail,
      replyTo: data.email,
      subject: `New contact from ${data.name}: ${data.subject}`,
      html: getContactAdminEmail(data),
    });

    if (adminEmailResult.error) {
      console.error('Failed to send admin email:', adminEmailResult.error);
    }

    // Send auto-reply to user
    const userEmailResult = await resend.emails.send({
      from: EMAIL_CONFIG.from,
      to: data.email,
      replyTo: EMAIL_CONFIG.replyTo,
      subject: 'Thank you for contacting SOUTH Serbia',
      html: getContactAutoReply(data),
    });

    if (userEmailResult.error) {
      console.error('Failed to send user auto-reply:', userEmailResult.error);
    }

    return {
      success: true,
      message: 'Thank you! Your message has been sent.',
    };
  } catch (error) {
    console.error('Contact form error:', error);
    return {
      success: false,
      message: 'An error occurred. Please try again.',
    };
  }
}
