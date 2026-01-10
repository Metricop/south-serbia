'use server';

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

    // Log the submission (in production, would send email or store in database)
    console.log('Demo request submission:', {
      ...data,
      timestamp: new Date().toISOString(),
    });

    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 500));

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
