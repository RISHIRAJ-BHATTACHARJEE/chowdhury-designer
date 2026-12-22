export function isValidE164(value: string | undefined): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  // Reject known placeholder numbers from dev brief
  if (trimmed.includes('9876543210') || trimmed.includes('0123456789')) return false;
  return /^\+[1-9]\d{7,14}$/.test(trimmed);
}

export function getContactConfig() {
  const rawPhone = process.env.NEXT_PUBLIC_BUSINESS_PHONE_E164;
  const rawWhatsapp = process.env.NEXT_PUBLIC_BUSINESS_WHATSAPP_E164;
  const phoneE164 = isValidE164(rawPhone) ? rawPhone.trim() : null;
  const whatsappE164 = isValidE164(rawWhatsapp) ? rawWhatsapp.trim() : null;

  return {
    phoneE164,
    whatsappE164,
    email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || 'chowdhurydesigners@gmail.com',
    instagramUrl:
      process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://www.instagram.com/chowdhury_designer/',
  };
}

export function buildWhatsAppUrl(
  whatsappE164: string,
  options?: { service?: string; location?: string }
): string {
  const digits = whatsappE164.replace(/\D/g, '');
  const serviceText = options?.service || 'interior design';
  const locationText = options?.location ? ` in ${options.location}` : '';
  const message = `Hello Chowdhury Designer, I'm interested in ${serviceText} for a project${locationText}. I'd like to discuss my requirements.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
