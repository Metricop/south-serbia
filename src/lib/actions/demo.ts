'use server';

import { resend, EMAIL_CONFIG } from '@/lib/resend';
import { getDemoAdminEmail } from '@/lib/emails/admin-emails';
import { getDemoAutoReply } from '@/lib/emails/user-emails';

export interface DemoFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  products: string;
  demoType: string;
  preferredDate: string;
  preferredTime?: string;
  message?: string;
}

export interface DemoFormResult {
  success: boolean;
  message: string;
}

export async function submitDemoRequest(
  data: DemoFormData
): Promise<DemoFormResult> {
  try {
    // Validate required fields
    if (!data.name || !data.email || !data.phone || !data.company || !data.products || !data.demoType || !data.preferredDate) {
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
    console.log('Demo request submission:', {
      ...data,
      timestamp: new Date().toISOString(),
    });

    const demoTypeLabels: Record<string, string> = {
      onsite: 'On-site Demo',
      showroom: 'Showroom Visit',
      online: 'Online Demo',
    };

    // Send admin notification email
    const adminEmailResult = await resend.emails.send({
      from: EMAIL_CONFIG.from,
      to: EMAIL_CONFIG.adminEmail,
      replyTo: data.email,
      subject: `Demo request from ${data.company} - ${demoTypeLabels[data.demoType] || data.demoType}`,
      html: getDemoAdminEmail(data),
    });

    if (adminEmailResult.error) {
      console.error('Failed to send admin email:', adminEmailResult.error);
    }

    // Send auto-reply to user
    const userEmailResult = await resend.emails.send({
      from: EMAIL_CONFIG.from,
      to: data.email,
      replyTo: EMAIL_CONFIG.replyTo,
      subject: `Demo scheduled for ${new Date(data.preferredDate).toLocaleDateString()}`,
      html: getDemoAutoReply(data),
    });

    if (userEmailResult.error) {
      console.error('Failed to send user auto-reply:', userEmailResult.error);
    }

    return {
      success: true,
      message: 'Thank you! Your demo request has been received. We will contact you to confirm the schedule.',
    };
  } catch (error) {
    console.error('Demo form error:', error);
    return {
      success: false,
      message: 'An error occurred. Please try again.',
    };
  }
}
