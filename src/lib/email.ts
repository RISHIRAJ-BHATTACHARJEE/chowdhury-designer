import { Resend } from 'resend';

interface EnquiryEmailPayload {
  requestId: string;
  fullName: string;
  phone: string;
  email?: string;
  location: string;
  propertyType: string;
  service: string;
  budgetRange?: string;
  projectTimeline?: string;
  requirements?: string;
  sourcePage?: string;
  projectSlug?: string;
}

export async function sendEnquiryNotification(
  payload: EnquiryEmailPayload
): Promise<{ sent: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL;
  const toEmail = process.env.ENQUIRY_TO_EMAIL || 'chowdhurydesigners@gmail.com';

  if (!apiKey || !fromEmail) {
    return { sent: false, error: 'Email adapter not configured.' };
  }

  const resend = new Resend(apiKey);
  const lines = [
    `New project enquiry received (${payload.requestId})`,
    '',
    `Name: ${payload.fullName}`,
    `Phone: ${payload.phone}`,
    `Email: ${payload.email || 'Not provided'}`,
    `Location: ${payload.location}`,
    `Property Type: ${payload.propertyType}`,
    `Service: ${payload.service}`,
    `Budget Range: ${payload.budgetRange || 'Not specified'}`,
    `Timeline: ${payload.projectTimeline || 'Not specified'}`,
    `Source Page: ${payload.sourcePage || 'Website'}`,
    payload.projectSlug ? `Reference Collection: ${payload.projectSlug}` : null,
    '',
    'Requirements:',
    payload.requirements || 'No additional brief provided.',
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  try {
    const result = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      subject: `New Enquiry: ${payload.service} — ${payload.location}`,
      text: lines,
    });

    if (result.error) {
      return { sent: false, error: result.error.message };
    }
    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      error: err instanceof Error ? err.message : 'Unknown email error',
    };
  }
}
