import { z } from 'zod';

export const SERVICE_OPTIONS = [
  'Gypsum Ceiling',
  'Residential Interior Design',
  'Commercial Interior Design',
  'Modular Kitchen Design',
  'Custom Furniture & Woodwork',
  'Renovation & Remodeling',
  'Turnkey Interior Solutions',
  'Not sure yet',
] as const;

export const PROPERTY_TYPE_OPTIONS = ['Residential', 'Commercial', 'Other'] as const;

export const BUDGET_OPTIONS = [
  'Below ₹50,000',
  '₹50,000–₹2 lakh',
  '₹2–5 lakh',
  '₹5–10 lakh',
  'Above ₹10 lakh',
  'Need an estimate',
] as const;

export const TIMELINE_OPTIONS = [
  'Immediately',
  'Within 1 month',
  'Within 3 months',
  'Within 6 months',
  'Just exploring',
] as const;

export function normalizePhone(raw: string): string {
  const cleaned = raw.replace(/[\s\-().]/g, '');
  if (/^[6-9]\d{9}$/.test(cleaned)) {
    return `+91${cleaned}`;
  }
  if (/^0[6-9]\d{9}$/.test(cleaned)) {
    return `+91${cleaned.slice(1)}`;
  }
  if (/^91[6-9]\d{9}$/.test(cleaned)) {
    return `+${cleaned}`;
  }
  return cleaned;
}

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name.')
    .max(120, 'Name must be 120 characters or fewer.'),
  phone: z
    .string()
    .trim()
    .transform(normalizePhone)
    .refine(
      (val) => /^\+?[1-9]\d{7,14}$/.test(val),
      'Please enter a valid 10-digit Indian mobile number or international number.'
    ),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(160)
    .optional()
    .or(z.literal('')),
  location: z
    .string()
    .trim()
    .min(2, 'Please enter your project city or district.')
    .max(200, 'Location must be 200 characters or fewer.'),
  propertyType: z.enum(PROPERTY_TYPE_OPTIONS),
  service: z.enum(SERVICE_OPTIONS, {
    errorMap: () => ({ message: 'Please select a service of interest.' }),
  }),
  budgetRange: z.enum(BUDGET_OPTIONS).optional().or(z.literal('')),
  projectTimeline: z.enum(TIMELINE_OPTIONS).optional().or(z.literal('')),
  requirements: z
    .string()
    .trim()
    .max(3000, 'Project brief must be 3,000 characters or fewer.')
    .optional()
    .or(z.literal('')),
  consent: z.boolean().refine((v) => v === true, {
    message: 'Please confirm you agree to be contacted regarding this enquiry.',
  }),
  sourcePage: z.string().trim().max(200).optional(),
  projectSlug: z.string().trim().max(120).optional(),
  utmSource: z.string().trim().max(100).optional(),
  utmMedium: z.string().trim().max(100).optional(),
  utmCampaign: z.string().trim().max(100).optional(),
  website: z.string().max(200).optional(), // Honeypot field
  turnstileToken: z.string().max(2048).optional(),
  idempotencyKey: z.string().max(128).optional(),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;
