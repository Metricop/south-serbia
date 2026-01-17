import { wrapInBaseTemplate, emailHeader, emailFooter } from './base-template';
import type { ContactFormData } from '@/lib/actions/contact';
import type { QuoteFormData } from '@/lib/actions/quote';
import type { DemoFormData } from '@/lib/actions/demo';

// Admin notification for contact form
export function getContactAdminEmail(data: ContactFormData): string {
  const content = `
    ${emailHeader}
    <div class="content">
      <h2 class="title">New Contact Form Submission</h2>
      <p class="subtitle">You have received a new inquiry through the website contact form.</p>

      <div class="info-card">
        <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;">
              <span style="font-size: 13px; color: #6b7280; font-weight: 500;">Name</span><br>
              <span style="font-size: 14px; color: #111827;">${data.name}</span>
            </td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;">
              <span style="font-size: 13px; color: #6b7280; font-weight: 500;">Email</span><br>
              <a href="mailto:${data.email}" style="font-size: 14px; color: #d91f20; text-decoration: none;">${data.email}</a>
            </td>
          </tr>
          ${data.phone ? `
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;">
              <span style="font-size: 13px; color: #6b7280; font-weight: 500;">Phone</span><br>
              <a href="tel:${data.phone}" style="font-size: 14px; color: #d91f20; text-decoration: none;">${data.phone}</a>
            </td>
          </tr>
          ` : ''}
          ${data.company ? `
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;">
              <span style="font-size: 13px; color: #6b7280; font-weight: 500;">Company</span><br>
              <span style="font-size: 14px; color: #111827;">${data.company}</span>
            </td>
          </tr>
          ` : ''}
          <tr>
            <td style="padding: 10px 0;">
              <span style="font-size: 13px; color: #6b7280; font-weight: 500;">Subject</span><br>
              <span style="font-size: 14px; color: #111827; font-weight: 600;">${data.subject}</span>
            </td>
          </tr>
        </table>
      </div>

      <div class="message-box">
        <div class="message-label">Message</div>
        <p class="message-text">${data.message}</p>
      </div>

      <div style="text-align: center;">
        <a href="mailto:${data.email}?subject=Re: ${encodeURIComponent(data.subject)}" class="cta-button">
          Reply to ${data.name}
        </a>
      </div>

      <div class="divider"></div>
      <p style="font-size: 12px; color: #9ca3af; text-align: center;">
        Submitted on ${new Date().toLocaleString('sr-Latn-RS', { dateStyle: 'long', timeStyle: 'short' })}
      </p>
    </div>
    ${emailFooter}
  `;

  return wrapInBaseTemplate(content, `New contact from ${data.name}: ${data.subject}`);
}

// Admin notification for quote request
export function getQuoteAdminEmail(data: QuoteFormData): string {
  const timelineLabels: Record<string, string> = {
    immediate: 'Urgent (within 2 weeks)',
    month: 'Within a month',
    quarter: 'Within 3 months',
    later: 'Later / exploring options',
  };

  const content = `
    ${emailHeader}
    <div class="content">
      <h2 class="title">New Quote Request</h2>
      <p class="subtitle">A potential customer has requested a quote for surveying equipment.</p>

      <div class="info-card">
        <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;">
              <span style="font-size: 13px; color: #6b7280; font-weight: 500;">Name</span><br>
              <span style="font-size: 14px; color: #111827;">${data.name}</span>
            </td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;">
              <span style="font-size: 13px; color: #6b7280; font-weight: 500;">Company</span><br>
              <span style="font-size: 14px; color: #111827; font-weight: 600;">${data.company}</span>
            </td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;">
              <span style="font-size: 13px; color: #6b7280; font-weight: 500;">Email</span><br>
              <a href="mailto:${data.email}" style="font-size: 14px; color: #d91f20; text-decoration: none;">${data.email}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;">
              <span style="font-size: 13px; color: #6b7280; font-weight: 500;">Phone</span><br>
              <a href="tel:${data.phone}" style="font-size: 14px; color: #d91f20; text-decoration: none;">${data.phone}</a>
            </td>
          </tr>
        </table>
      </div>

      <div style="background: linear-gradient(135deg, #fef3f2 0%, #fef2f2 100%); border-radius: 12px; padding: 20px; margin: 24px 0;">
        <h3 style="margin: 0 0 16px 0; font-size: 16px; color: #d91f20;">Products of Interest</h3>
        <p style="margin: 0; font-size: 15px; color: #111827; font-weight: 500;">${data.products}</p>
        ${data.quantity ? `<p style="margin: 8px 0 0 0; font-size: 14px; color: #6b7280;">Quantity: ${data.quantity}</p>` : ''}
      </div>

      <div class="info-card">
        <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
          <tr>
            <td style="padding: 10px 0;">
              <span style="font-size: 13px; color: #6b7280; font-weight: 500;">Purchase Timeline</span><br>
              <span style="font-size: 14px; color: #111827; font-weight: 600;">${timelineLabels[data.timeline] || data.timeline}</span>
            </td>
          </tr>
        </table>
      </div>

      ${data.message ? `
      <div class="message-box">
        <div class="message-label">Additional Notes</div>
        <p class="message-text">${data.message}</p>
      </div>
      ` : ''}

      <div style="text-align: center;">
        <a href="mailto:${data.email}?subject=Your SOUTH Equipment Quote Request" class="cta-button">
          Send Quote to ${data.name}
        </a>
      </div>

      <div class="divider"></div>
      <p style="font-size: 12px; color: #9ca3af; text-align: center;">
        Submitted on ${new Date().toLocaleString('sr-Latn-RS', { dateStyle: 'long', timeStyle: 'short' })}
      </p>
    </div>
    ${emailFooter}
  `;

  return wrapInBaseTemplate(content, `Quote request from ${data.company} - ${data.products}`);
}

// Admin notification for demo request
export function getDemoAdminEmail(data: DemoFormData): string {
  const demoTypeLabels: Record<string, string> = {
    onsite: 'On-site Demo',
    showroom: 'Showroom Visit',
    online: 'Online Demo',
  };

  const content = `
    ${emailHeader}
    <div class="content">
      <h2 class="title">New Demo Request</h2>
      <p class="subtitle">A customer wants to schedule a product demonstration.</p>

      <div style="background: linear-gradient(135deg, #d91f20 0%, #e54647 100%); border-radius: 12px; padding: 20px; margin: 0 0 24px 0; text-align: center;">
        <p style="margin: 0; font-size: 13px; color: rgba(255,255,255,0.8); text-transform: uppercase; letter-spacing: 1px;">Demo Type</p>
        <p style="margin: 8px 0 0 0; font-size: 20px; color: #ffffff; font-weight: 700;">${demoTypeLabels[data.demoType] || data.demoType}</p>
      </div>

      <div class="info-card">
        <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;">
              <span style="font-size: 13px; color: #6b7280; font-weight: 500;">Preferred Date</span><br>
              <span style="font-size: 16px; color: #111827; font-weight: 600;">${new Date(data.preferredDate).toLocaleDateString('sr-Latn-RS', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </td>
          </tr>
          ${data.preferredTime ? `
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;">
              <span style="font-size: 13px; color: #6b7280; font-weight: 500;">Preferred Time</span><br>
              <span style="font-size: 14px; color: #111827;">${data.preferredTime}</span>
            </td>
          </tr>
          ` : ''}
          <tr>
            <td style="padding: 10px 0;">
              <span style="font-size: 13px; color: #6b7280; font-weight: 500;">Products to Demo</span><br>
              <span style="font-size: 14px; color: #111827; font-weight: 500;">${data.products}</span>
            </td>
          </tr>
        </table>
      </div>

      <div class="info-card">
        <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;">
              <span style="font-size: 13px; color: #6b7280; font-weight: 500;">Name</span><br>
              <span style="font-size: 14px; color: #111827;">${data.name}</span>
            </td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;">
              <span style="font-size: 13px; color: #6b7280; font-weight: 500;">Company</span><br>
              <span style="font-size: 14px; color: #111827; font-weight: 600;">${data.company}</span>
            </td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;">
              <span style="font-size: 13px; color: #6b7280; font-weight: 500;">Email</span><br>
              <a href="mailto:${data.email}" style="font-size: 14px; color: #d91f20; text-decoration: none;">${data.email}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 10px 0;">
              <span style="font-size: 13px; color: #6b7280; font-weight: 500;">Phone</span><br>
              <a href="tel:${data.phone}" style="font-size: 14px; color: #d91f20; text-decoration: none;">${data.phone}</a>
            </td>
          </tr>
        </table>
      </div>

      ${data.message ? `
      <div class="message-box">
        <div class="message-label">Additional Notes</div>
        <p class="message-text">${data.message}</p>
      </div>
      ` : ''}

      <div style="text-align: center;">
        <a href="mailto:${data.email}?subject=Demo Confirmation - SOUTH Serbia" class="cta-button">
          Confirm Demo with ${data.name}
        </a>
      </div>

      <div class="divider"></div>
      <p style="font-size: 12px; color: #9ca3af; text-align: center;">
        Submitted on ${new Date().toLocaleString('sr-Latn-RS', { dateStyle: 'long', timeStyle: 'short' })}
      </p>
    </div>
    ${emailFooter}
  `;

  return wrapInBaseTemplate(content, `Demo request from ${data.company} - ${demoTypeLabels[data.demoType]}`);
}
