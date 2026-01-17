'use server';

import { resend, EMAIL_CONFIG } from '@/lib/resend';
import { getQuoteAdminEmail } from '@/lib/emails/admin-emails';
import { getQuoteAutoReply } from '@/lib/emails/user-emails';

export interface QuoteFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  products: string;
  quantity?: string;
  timeline: string;
  message?: string;
}

export interface QuoteFormResult {
  success: boolean;
  message: string;
}

export async function submitQuoteRequest(
  data: QuoteFormData
): Promise<QuoteFormResult> {
  try {
    // Validate required fields
    if (!data.name || !data.email || !data.phone || !data.company || !data.products || !data.timeline) {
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
    console.log('Quote request submission:', {
      ...data,
      timestamp: new Date().toISOString(),
    });

    // Send admin notification email
    const adminEmailResult = await resend.emails.send({
      from: EMAIL_CONFIG.from,
      to: EMAIL_CONFIG.adminEmail,
      replyTo: data.email,
      subject: `Quote request from ${data.company} - ${data.products}`,
      html: getQuoteAdminEmail(data),
    });

    if (adminEmailResult.error) {
      console.error('Failed to send admin email:', adminEmailResult.error);
    }

    // Send auto-reply to user
    const userEmailResult = await resend.emails.send({
      from: EMAIL_CONFIG.from,
      to: data.email,
      replyTo: EMAIL_CONFIG.replyTo,
      subject: 'Your SOUTH Serbia quote request has been received',
      html: getQuoteAutoReply(data),
    });

    if (userEmailResult.error) {
      console.error('Failed to send user auto-reply:', userEmailResult.error);
    }

    return {
      success: true,
      message: 'Thank you! Your quote request has been received. We will contact you soon.',
    };
  } catch (error) {
    console.error('Quote form error:', error);
    return {
      success: false,
      message: 'An error occurred. Please try again.',
    };
  }
}
