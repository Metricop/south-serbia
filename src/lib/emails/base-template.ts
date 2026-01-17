// Modern responsive email base template with SOUTH branding

export const baseStyles = `
  body {
    margin: 0;
    padding: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    background-color: #f4f4f5;
    color: #1f2937;
  }
  .container {
    max-width: 600px;
    margin: 0 auto;
    background-color: #ffffff;
  }
  .header {
    background: linear-gradient(135deg, #d91f20 0%, #b01919 100%);
    padding: 32px 24px;
    text-align: center;
  }
  .header-logo {
    font-size: 28px;
    font-weight: bold;
    color: #ffffff;
    margin: 0;
    letter-spacing: -0.5px;
  }
  .header-tagline {
    color: rgba(255, 255, 255, 0.85);
    font-size: 14px;
    margin-top: 4px;
  }
  .content {
    padding: 32px 24px;
  }
  .title {
    font-size: 24px;
    font-weight: 600;
    color: #111827;
    margin: 0 0 16px 0;
  }
  .subtitle {
    font-size: 16px;
    color: #6b7280;
    margin: 0 0 24px 0;
    line-height: 1.5;
  }
  .info-card {
    background-color: #f9fafb;
    border: 1px solid #e5e7eb;
    border-radius: 12px;
    padding: 20px;
    margin: 24px 0;
  }
  .info-row {
    display: flex;
    padding: 8px 0;
    border-bottom: 1px solid #e5e7eb;
  }
  .info-row:last-child {
    border-bottom: none;
  }
  .info-label {
    font-size: 13px;
    color: #6b7280;
    font-weight: 500;
    min-width: 120px;
  }
  .info-value {
    font-size: 14px;
    color: #111827;
    flex: 1;
  }
  .message-box {
    background-color: #fef3f2;
    border-left: 4px solid #d91f20;
    padding: 16px;
    margin: 24px 0;
    border-radius: 0 8px 8px 0;
  }
  .message-label {
    font-size: 12px;
    color: #d91f20;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 8px;
  }
  .message-text {
    font-size: 14px;
    color: #374151;
    line-height: 1.6;
    margin: 0;
    white-space: pre-wrap;
  }
  .cta-button {
    display: inline-block;
    background: linear-gradient(135deg, #d91f20 0%, #e54647 100%);
    color: #ffffff;
    padding: 14px 28px;
    text-decoration: none;
    border-radius: 50px;
    font-weight: 600;
    font-size: 14px;
    margin: 24px 0;
  }
  .divider {
    height: 1px;
    background-color: #e5e7eb;
    margin: 24px 0;
  }
  .footer {
    background-color: #1f2937;
    padding: 32px 24px;
    text-align: center;
  }
  .footer-logo {
    font-size: 20px;
    font-weight: bold;
    color: #ffffff;
    margin-bottom: 16px;
  }
  .footer-text {
    font-size: 13px;
    color: #9ca3af;
    margin: 4px 0;
    line-height: 1.5;
  }
  .footer-link {
    color: #d91f20;
    text-decoration: none;
  }
  .social-links {
    margin: 20px 0;
  }
  .social-link {
    display: inline-block;
    margin: 0 8px;
    color: #9ca3af;
    text-decoration: none;
    font-size: 13px;
  }
  @media only screen and (max-width: 600px) {
    .content {
      padding: 24px 16px;
    }
    .header {
      padding: 24px 16px;
    }
    .title {
      font-size: 20px;
    }
    .info-row {
      flex-direction: column;
    }
    .info-label {
      margin-bottom: 4px;
    }
  }
`;

export function wrapInBaseTemplate(content: string, previewText: string = ''): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>SOUTH Serbia</title>
  ${previewText ? `<meta name="x-apple-disable-message-reformatting"><!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><![endif]--><span style="display:none;font-size:0px;line-height:0px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;visibility:hidden;">${previewText}</span>` : ''}
  <style>
    ${baseStyles}
  </style>
</head>
<body>
  <div class="container">
    ${content}
  </div>
</body>
</html>
`;
}

export const emailHeader = `
<div class="header">
  <h1 class="header-logo">SOUTH Serbia</h1>
  <p class="header-tagline">Professional Surveying Equipment</p>
</div>
`;

export const emailFooter = `
<div class="footer">
  <div class="footer-logo">SOUTH Serbia</div>
  <p class="footer-text">Bulevar Mihajla Pupina 10, 11070 Novi Beograd</p>
  <p class="footer-text">
    <a href="tel:+381111234567" class="footer-link">+381 11 123 4567</a> |
    <a href="mailto:info@metricop.com" class="footer-link">info@metricop.com</a>
  </p>
  <p class="footer-text" style="margin-top: 16px;">
    <a href="https://southsrbija.netlify.app" class="footer-link">www.southsrbija.netlify.app</a>
  </p>
  <p class="footer-text" style="margin-top: 24px; font-size: 11px; color: #6b7280;">
    &copy; ${new Date().getFullYear()} SOUTH Serbia. All rights reserved.
  </p>
</div>
`;
