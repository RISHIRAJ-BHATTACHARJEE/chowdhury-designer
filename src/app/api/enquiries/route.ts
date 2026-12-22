import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'node:crypto';
import { enquirySchema } from '@/lib/validations';
import {
  checkRateLimit,
  getCachedIdempotency,
  setCachedIdempotency,
  verifyTurnstileToken,
} from '@/lib/spam-protection';
import { getSupabaseServerClient } from '@/lib/supabase-server';
import { sendEnquiryNotification } from '@/lib/email';

const MAX_BODY_BYTES = 24 * 1024;

export async function POST(request: NextRequest) {
  const contentType = request.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    return NextResponse.json(
      { success: false, message: 'Unsupported content type.' },
      { status: 415 }
    );
  }

  const rawText = await request.text();
  if (Buffer.byteLength(rawText, 'utf8') > MAX_BODY_BYTES) {
    return NextResponse.json(
      { success: false, message: 'Request payload is too large.' },
      { status: 413 }
    );
  }

  let body: unknown;
  try {
    body = JSON.parse(rawText);
  } catch {
    return NextResponse.json(
      { success: false, message: 'Invalid JSON payload.' },
      { status: 400 }
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        message: 'Please check the highlighted form fields.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot trap: silently accept without storing if filled by a bot
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json({
      success: true,
      mode: 'demo',
      requestId: `ignored-${randomUUID().slice(0, 8)}`,
      message: 'Enquiry received.',
    });
  }

  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown';

  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        success: false,
        message: `Too many requests. Please try again in ${rate.retryAfterSec ?? 60} seconds.`,
      },
      { status: 429 }
    );
  }

  const cachedId = getCachedIdempotency(data.idempotencyKey);
  const mode = process.env.ENQUIRY_MODE === 'live' ? 'live' : 'demo';

  if (cachedId) {
    return NextResponse.json({
      success: true,
      mode,
      requestId: cachedId,
      message:
        mode === 'live'
          ? 'Your enquiry has already been recorded.'
          : 'Demo validation succeeded (no enquiry was sent).',
    });
  }

  if (mode === 'demo') {
    const demoId = `DEMO-${randomUUID().slice(0, 8).toUpperCase()}`;
    setCachedIdempotency(data.idempotencyKey, demoId);
    return NextResponse.json({
      success: true,
      mode: 'demo',
      requestId: demoId,
      message:
        'Demo mode: your enquiry details passed validation, but no message was sent or stored remotely.',
    });
  }

  // Live mode: fail closed if Turnstile or Supabase are not configured
  const turnstileCheck = await verifyTurnstileToken(data.turnstileToken, ip);
  if (!turnstileCheck.ok) {
    return NextResponse.json(
      {
        success: false,
        message: turnstileCheck.reason || 'Security verification failed.',
      },
      { status: 400 }
    );
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      {
        success: false,
        message: 'Enquiry storage is not configured yet. Please email us directly.',
      },
      { status: 503 }
    );
  }

  const { data: inserted, error: dbError } = await supabase
    .from('enquiries')
    .insert({
      full_name: data.fullName,
      phone: data.phone,
      email: data.email || null,
      location: data.location,
      property_type: data.propertyType,
      service: data.service,
      budget_range: data.budgetRange || null,
      project_timeline: data.projectTimeline || null,
      requirements: data.requirements || null,
      source: 'website',
      source_page: data.sourcePage || null,
      project_slug: data.projectSlug || null,
      utm_source: data.utmSource || null,
      utm_medium: data.utmMedium || null,
      utm_campaign: data.utmCampaign || null,
    })
    .select('id')
    .single();

  if (dbError || !inserted?.id) {
    console.error('Supabase insert error:', dbError?.message);
    return NextResponse.json(
      {
        success: false,
        message: 'We could not save your enquiry right now. Please try again or email us directly.',
      },
      { status: 500 }
    );
  }

  const requestId = String(inserted.id);
  setCachedIdempotency(data.idempotencyKey, requestId);

  const emailResult = await sendEnquiryNotification({
    requestId,
    fullName: data.fullName,
    phone: data.phone,
    email: data.email || undefined,
    location: data.location,
    propertyType: data.propertyType,
    service: data.service,
    budgetRange: data.budgetRange || undefined,
    projectTimeline: data.projectTimeline || undefined,
    requirements: data.requirements || undefined,
    sourcePage: data.sourcePage,
    projectSlug: data.projectSlug,
  });

  if (!emailResult.sent) {
    console.warn('Enquiry stored, notification email failed:', emailResult.error);
  }

  return NextResponse.json({
    success: true,
    mode: 'live',
    requestId,
    emailSent: emailResult.sent,
    message: 'Thank you. Your consultation request has been received.',
  });
}
