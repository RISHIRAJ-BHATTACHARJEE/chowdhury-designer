'use client';

type AnalyticsEventName =
  | 'service_viewed'
  | 'portfolio_collection_opened'
  | 'cta_clicked'
  | 'form_started'
  | 'enquiry_success'
  | 'whatsapp_clicked'
  | 'call_clicked';

export function hasAnalyticsConsent(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem('cd_analytics_consent') === 'granted';
  } catch {
    return false;
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined') return;
  if (!process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) return;
  if (!hasAnalyticsConsent()) return;

  const win = window as unknown as {
    gtag?: (cmd: string, event: string, args?: Record<string, unknown>) => void;
  };
  if (typeof win.gtag === 'function') {
    win.gtag('event', eventName, params ?? {});
  }
}
