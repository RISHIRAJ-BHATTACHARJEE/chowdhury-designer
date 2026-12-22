'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import {
  BUDGET_OPTIONS,
  enquirySchema,
  type EnquiryFormValues,
  PROPERTY_TYPE_OPTIONS,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
} from '@/lib/validations';
import type { EnquiryResponse } from '@/types';
import { trackEvent } from '@/lib/analytics';

interface ProjectEnquiryFormProps {
  defaultService?: string;
  defaultLocation?: string;
  projectSlug?: string;
  sourcePage?: string;
  compact?: boolean;
}

const SLUG_TO_SERVICE: Record<string, (typeof SERVICE_OPTIONS)[number]> = {
  'gypsum-ceiling': 'Gypsum Ceiling',
  'residential-interior-design': 'Residential Interior Design',
  'commercial-interior-design': 'Commercial Interior Design',
  'modular-kitchen': 'Modular Kitchen Design',
  'custom-furniture': 'Custom Furniture & Woodwork',
  renovation: 'Renovation & Remodeling',
  'turnkey-interiors': 'Turnkey Interior Solutions',
};

export function ProjectEnquiryForm({
  defaultService,
  defaultLocation,
  projectSlug,
  sourcePage = '/',
  compact = false,
}: ProjectEnquiryFormProps) {
  const router = useRouter();
  const [serverResult, setServerResult] = useState<EnquiryResponse | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [formStarted, setFormStarted] = useState(false);

  const mappedService =
    (defaultService && SLUG_TO_SERVICE[defaultService]) ||
    (SERVICE_OPTIONS.includes(defaultService as (typeof SERVICE_OPTIONS)[number])
      ? (defaultService as (typeof SERVICE_OPTIONS)[number])
      : 'Gypsum Ceiling');

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      location: defaultLocation || '',
      propertyType: 'Residential',
      service: mappedService,
      budgetRange: '',
      projectTimeline: '',
      requirements: '',
      consent: false,
      sourcePage,
      projectSlug: projectSlug || '',
      website: '',
      idempotencyKey: '',
    },
  });

  useEffect(() => {
    setValue('idempotencyKey', crypto.randomUUID());
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get('utm_source');
    const utmMedium = params.get('utm_medium');
    const utmCampaign = params.get('utm_campaign');
    const serviceParam = params.get('service');
    const projectParam = params.get('project');
    const locationParam = params.get('location');

    if (utmSource) setValue('utmSource', utmSource.slice(0, 100));
    if (utmMedium) setValue('utmMedium', utmMedium.slice(0, 100));
    if (utmCampaign) setValue('utmCampaign', utmCampaign.slice(0, 100));
    if (projectParam) setValue('projectSlug', projectParam.slice(0, 120));
    if (locationParam) setValue('location', locationParam.slice(0, 200));
    if (serviceParam && SLUG_TO_SERVICE[serviceParam]) {
      setValue('service', SLUG_TO_SERVICE[serviceParam]);
    }
  }, [setValue]);

  const handleFirstInteraction = () => {
    if (!formStarted) {
      setFormStarted(true);
      trackEvent('form_started', { source_page: sourcePage });
    }
  };

  const onSubmit = async (values: EnquiryFormValues) => {
    setServerError(null);
    setServerResult(null);

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const json = (await res.json()) as EnquiryResponse & { message?: string };

      if (!res.ok || !json.success) {
        setServerError(json.message || 'Unable to submit enquiry. Please check your entries.');
        return;
      }

      if (json.mode === 'live') {
        trackEvent('enquiry_success', { service: values.service });
        router.push('/thank-you');
        return;
      }

      // Demo mode: show explicit honest confirmation without redirecting to /thank-you
      setServerResult(json);
    } catch {
      setServerError('Network error while submitting. Please try again or email us directly.');
    }
  };

  if (serverResult && serverResult.mode === 'demo') {
    return (
      <div
        className="rounded-md border border-champagne/50 bg-ivory p-6 text-charcoal md:p-8"
        role="status"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-walnut" aria-hidden="true" />
          <div>
            <h3 className="font-serif text-2xl font-semibold">Demo Validation Complete</h3>
            <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
              {serverResult.message} Reference ID:{' '}
              <span className="font-mono text-xs font-semibold">{serverResult.requestId}</span>.
            </p>
            <p className="mt-2 text-xs text-stone">
              Note: Remote enquiry storage and email delivery activate once live credentials are
              configured in <code>.env</code>.
            </p>
            <button
              type="button"
              onClick={() => {
                setServerResult(null);
                setValue('idempotencyKey', crypto.randomUUID());
              }}
              className="mt-5 inline-flex min-h-[42px] items-center rounded-sm border border-charcoal/25 px-4 py-2 text-xs font-medium text-charcoal hover:bg-ivory-warm"
            >
              Test Another Enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputClass =
    'mt-1.5 block w-full rounded-sm border border-charcoal/20 bg-white px-3.5 py-2.5 text-sm text-charcoal placeholder:text-stone focus:border-walnut focus:outline-none';
  const labelClass = 'block text-xs font-semibold tracking-wide text-charcoal uppercase';

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      onFocus={handleFirstInteraction}
      noValidate
      className="space-y-4"
    >
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      {serverError && (
        <div
          className="flex items-start gap-2.5 rounded-sm border border-red-800/30 bg-red-50 p-3.5 text-sm text-red-900"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className={labelClass}>
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            className={inputClass}
            {...register('fullName')}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-700">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            Mobile Number *
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98XXX XXXXX"
            aria-invalid={Boolean(errors.phone)}
            className={inputClass}
            {...register('phone')}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="location" className={labelClass}>
            Project City / District *
          </label>
          <input
            id="location"
            type="text"
            placeholder="e.g. Tinsukia, Dibrugarh, Itanagar"
            aria-invalid={Boolean(errors.location)}
            className={inputClass}
            {...register('location')}
          />
          {errors.location && (
            <p className="mt-1 text-xs text-red-700">{errors.location.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email (Optional)
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            className={inputClass}
            {...register('email')}
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="service" className={labelClass}>
            Service of Interest *
          </label>
          <select
            id="service"
            aria-invalid={Boolean(errors.service)}
            className={inputClass}
            {...register('service')}
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.service && <p className="mt-1 text-xs text-red-700">{errors.service.message}</p>}
        </div>

        <div>
          <label htmlFor="propertyType" className={labelClass}>
            Property Type
          </label>
          <select id="propertyType" className={inputClass} {...register('propertyType')}>
            {PROPERTY_TYPE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {!compact && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="budgetRange" className={labelClass}>
              Estimated Budget (Optional)
            </label>
            <select id="budgetRange" className={inputClass} {...register('budgetRange')}>
              <option value="">Select a range</option>
              {BUDGET_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="projectTimeline" className={labelClass}>
              Project Timeline (Optional)
            </label>
            <select id="projectTimeline" className={inputClass} {...register('projectTimeline')}>
              <option value="">Select timeline</option>
              {TIMELINE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div>
        <label htmlFor="requirements" className={labelClass}>
          Requirements / Project Brief (Optional)
        </label>
        <textarea
          id="requirements"
          rows={compact ? 3 : 4}
          placeholder="Tell us about your rooms, ceiling or interior ideas, or approximate area."
          className={inputClass}
          {...register('requirements')}
        />
        {errors.requirements && (
          <p className="mt-1 text-xs text-red-700">{errors.requirements.message}</p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-charcoal/80">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-charcoal/30 accent-walnut"
            {...register('consent')}
          />
          <span>
            I agree to share these details with Chowdhury Designer so they can respond to my
            consultation request in line with the{' '}
            <a href="/privacy-policy" className="underline hover:text-walnut">
              Privacy Policy
            </a>
            .
          </span>
        </label>
        {errors.consent && <p className="mt-1 text-xs text-red-700">{errors.consent.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-charcoal px-6 py-3 text-sm font-semibold text-ivory transition hover:bg-charcoal/90 disabled:opacity-60"
      >
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        <span>{isSubmitting ? 'Submitting...' : 'Request a Consultation'}</span>
      </button>
    </form>
  );
}
