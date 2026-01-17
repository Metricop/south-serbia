import { wrapInBaseTemplate, emailHeader, emailFooter } from './base-template';
import type { ContactFormData } from '@/lib/actions/contact';
import type { QuoteFormData } from '@/lib/actions/quote';
import type { DemoFormData } from '@/lib/actions/demo';

// Auto-reply for contact form
export function getContactAutoReply(data: ContactFormData): string {
  const content = `
    ${emailHeader}
    <div class="content">
      <h2 class="title">Thank You for Contacting Us!</h2>
      <p class="subtitle">Dear ${data.name},</p>
      <p style="font-size: 15px; color: #374151; line-height: 1.7; margin: 0 0 16px 0;">
        Thank you for reaching out to SOUTH Serbia. We have received your message and appreciate you taking the time to contact us.
      </p>
      <p style="font-size: 15px; color: #374151; line-height: 1.7; margin: 0 0 24px 0;">
        Our team will review your inquiry and get back to you within <strong>24 business hours</strong>. If your matter is urgent, please don't hesitate to call us directly.
      </p>

      <div class="info-card">
        <p style="font-size: 13px; color: #6b7280; margin: 0 0 12px 0; font-weight: 500;">Your message summary:</p>
        <p style="font-size: 14px; color: #111827; margin: 0; font-weight: 600;">Subject: ${data.subject}</p>
      </div>

      <div style="background: linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%); border-radius: 12px; padding: 24px; margin: 24px 0; text-align: center;">
        <p style="margin: 0 0 8px 0; font-size: 14px; color: #6b7280;">Need immediate assistance?</p>
        <p style="margin: 0; font-size: 18px; color: #111827; font-weight: 600;">
          <a href="tel:+381111234567" style="color: #d91f20; text-decoration: none;">+381 11 123 4567</a>
        </p>
        <p style="margin: 8px 0 0 0; font-size: 13px; color: #9ca3af;">Mon - Fri, 9:00 - 17:00</p>
      </div>

      <p style="font-size: 14px; color: #6b7280; line-height: 1.6;">
        In the meantime, feel free to explore our website for product information, downloads, and more.
      </p>

      <div style="text-align: center;">
        <a href="https://southsrbija.netlify.app/products" class="cta-button">
          Browse Our Products
        </a>
      </div>

      <div class="divider"></div>
      <p style="font-size: 14px; color: #374151; margin: 0;">
        Best regards,<br>
        <strong style="color: #d91f20;">The SOUTH Serbia Team</strong>
      </p>
    </div>
    ${emailFooter}
  `;

  return wrapInBaseTemplate(content, 'Thank you for contacting SOUTH Serbia');
}

// Auto-reply for quote request
export function getQuoteAutoReply(data: QuoteFormData): string {
  const content = `
    ${emailHeader}
    <div class="content">
      <h2 class="title">Quote Request Received!</h2>
      <p class="subtitle">Dear ${data.name},</p>
      <p style="font-size: 15px; color: #374151; line-height: 1.7; margin: 0 0 16px 0;">
        Thank you for your interest in SOUTH surveying equipment. We have received your quote request and our sales team is already working on preparing a customized offer for you.
      </p>

      <div style="background: linear-gradient(135deg, #fef3f2 0%, #fef2f2 100%); border-radius: 12px; padding: 20px; margin: 24px 0;">
        <h3 style="margin: 0 0 12px 0; font-size: 14px; color: #d91f20; text-transform: uppercase; letter-spacing: 0.5px;">Products Requested</h3>
        <p style="margin: 0; font-size: 16px; color: #111827; font-weight: 600;">${data.products}</p>
        ${data.quantity ? `<p style="margin: 8px 0 0 0; font-size: 14px; color: #6b7280;">Quantity: ${data.quantity}</p>` : ''}
      </div>

      <div class="info-card">
        <h4 style="margin: 0 0 16px 0; font-size: 14px; color: #111827;">What happens next?</h4>
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td style="padding: 8px 0; vertical-align: top; width: 30px;">
              <span style="display: inline-block; width: 24px; height: 24px; background: #d91f20; color: white; border-radius: 50%; text-align: center; line-height: 24px; font-size: 12px; font-weight: 600;">1</span>
            </td>
            <td style="padding: 8px 0 8px 12px;">
              <span style="font-size: 14px; color: #374151;">Our team reviews your requirements</span>
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 0; vertical-align: top;">
              <span style="display: inline-block; width: 24px; height: 24px; background: #d91f20; color: white; border-radius: 50%; text-align: center; line-height: 24px; font-size: 12px; font-weight: 600;">2</span>
            </td>
            <td style="padding: 8px 0 8px 12px;">
              <span style="font-size: 14px; color: #374151;">We prepare a personalized quote</span>
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 0; vertical-align: top;">
              <span style="display: inline-block; width: 24px; height: 24px; background: #d91f20; color: white; border-radius: 50%; text-align: center; line-height: 24px; font-size: 12px; font-weight: 600;">3</span>
            </td>
            <td style="padding: 8px 0 8px 12px;">
              <span style="font-size: 14px; color: #374151;">You receive your quote within 24-48 hours</span>
            </td>
          </tr>
        </table>
      </div>

      <p style="font-size: 15px; color: #374151; line-height: 1.7; margin: 24px 0;">
        We offer competitive pricing, flexible payment options, and excellent after-sales support for all SOUTH equipment.
      </p>

      <div style="background: linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%); border-radius: 12px; padding: 24px; margin: 24px 0; text-align: center;">
        <p style="margin: 0 0 8px 0; font-size: 14px; color: #6b7280;">Questions about your quote?</p>
        <p style="margin: 0; font-size: 18px; color: #111827; font-weight: 600;">
          <a href="tel:+381111234567" style="color: #d91f20; text-decoration: none;">+381 11 123 4567</a>
        </p>
      </div>

      <div style="text-align: center;">
        <a href="https://southsrbija.netlify.app/downloads" class="cta-button">
          Download Product Brochures
        </a>
      </div>

      <div class="divider"></div>
      <p style="font-size: 14px; color: #374151; margin: 0;">
        Best regards,<br>
        <strong style="color: #d91f20;">The SOUTH Serbia Sales Team</strong>
      </p>
    </div>
    ${emailFooter}
  `;

  return wrapInBaseTemplate(content, 'Your SOUTH Serbia quote request has been received');
}

// Auto-reply for demo request
export function getDemoAutoReply(data: DemoFormData): string {
  const demoTypeLabels: Record<string, string> = {
    onsite: 'On-site Demo',
    showroom: 'Showroom Visit',
    online: 'Online Demo',
  };

  const demoTypeDescriptions: Record<string, string> = {
    onsite: 'Our team will come to your location with the equipment for hands-on testing.',
    showroom: 'Visit our Belgrade showroom for a comprehensive demonstration of our products.',
    online: 'Join a virtual demonstration from the comfort of your office.',
  };

  const content = `
    ${emailHeader}
    <div class="content">
      <h2 class="title">Demo Request Confirmed!</h2>
      <p class="subtitle">Dear ${data.name},</p>
      <p style="font-size: 15px; color: #374151; line-height: 1.7; margin: 0 0 24px 0;">
        Thank you for scheduling a product demonstration with SOUTH Serbia. We're excited to show you our professional surveying equipment in action!
      </p>

      <div style="background: linear-gradient(135deg, #d91f20 0%, #e54647 100%); border-radius: 12px; padding: 24px; margin: 0 0 24px 0; text-align: center;">
        <p style="margin: 0 0 4px 0; font-size: 12px; color: rgba(255,255,255,0.8); text-transform: uppercase; letter-spacing: 1px;">Demo Type</p>
        <p style="margin: 0 0 12px 0; font-size: 22px; color: #ffffff; font-weight: 700;">${demoTypeLabels[data.demoType] || data.demoType}</p>
        <p style="margin: 0; font-size: 14px; color: rgba(255,255,255,0.9);">${demoTypeDescriptions[data.demoType] || ''}</p>
      </div>

      <div class="info-card">
        <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #e5e7eb;">
              <span style="font-size: 13px; color: #6b7280; font-weight: 500;">Requested Date</span><br>
              <span style="font-size: 16px; color: #111827; font-weight: 600;">${new Date(data.preferredDate).toLocaleDateString('sr-Latn-RS', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </td>
          </tr>
          ${data.preferredTime ? `
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #e5e7eb;">
              <span style="font-size: 13px; color: #6b7280; font-weight: 500;">Preferred Time</span><br>
              <span style="font-size: 14px; color: #111827;">${data.preferredTime}</span>
            </td>
          </tr>
          ` : ''}
          <tr>
            <td style="padding: 12px 0;">
              <span style="font-size: 13px; color: #6b7280; font-weight: 500;">Products</span><br>
              <span style="font-size: 14px; color: #111827;">${data.products}</span>
            </td>
          </tr>
        </table>
      </div>

      <div style="background-color: #fef3f2; border-radius: 8px; padding: 16px; margin: 24px 0;">
        <p style="margin: 0; font-size: 14px; color: #d91f20; font-weight: 500;">
          &#9432; Our team will contact you within 24 hours to confirm the exact date, time, and location.
        </p>
      </div>

      <p style="font-size: 14px; color: #6b7280; line-height: 1.6;">
        If you need to reschedule or have any questions before the demo, please don't hesitate to contact us.
      </p>

      <div style="background: linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%); border-radius: 12px; padding: 24px; margin: 24px 0; text-align: center;">
        <p style="margin: 0 0 8px 0; font-size: 14px; color: #6b7280;">Need to make changes?</p>
        <p style="margin: 0; font-size: 18px; color: #111827; font-weight: 600;">
          <a href="tel:+381111234567" style="color: #d91f20; text-decoration: none;">+381 11 123 4567</a>
        </p>
        <p style="margin: 8px 0 0 0; font-size: 13px; color: #9ca3af;">
          <a href="mailto:info@metricop.com" style="color: #6b7280; text-decoration: none;">info@metricop.com</a>
        </p>
      </div>

      <div style="text-align: center;">
        <a href="https://southsrbija.netlify.app/products" class="cta-button">
          Explore Products Before Demo
        </a>
      </div>

      <div class="divider"></div>
      <p style="font-size: 14px; color: #374151; margin: 0;">
        We look forward to meeting you!<br>
        <strong style="color: #d91f20;">The SOUTH Serbia Team</strong>
      </p>
    </div>
    ${emailFooter}
  `;

  return wrapInBaseTemplate(content, `Demo scheduled for ${new Date(data.preferredDate).toLocaleDateString()}`);
}
