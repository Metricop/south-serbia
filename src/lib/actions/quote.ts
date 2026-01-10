'use server';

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

    // Log the submission (in production, would send email or store in database)
    console.log('Quote request submission:', {
      ...data,
      timestamp: new Date().toISOString(),
    });

    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 500));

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
