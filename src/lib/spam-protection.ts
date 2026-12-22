// Server-side spam protection: honeypot, Turnstile verification, rate limiting, and idempotency.

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();
const idempotencyStore = new Map<string, { requestId: string; expiresAt: number }>();

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 6;

export function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || entry.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true };
  }

  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return {
      allowed: false,
      retryAfterSec: Math.ceil((entry.resetAt - now) / 1000),
    };
  }

  entry.count += 1;
  return { allowed: true };
}

export function getCachedIdempotency(key: string | undefined): string | null {
  if (!key) return null;
  const entry = idempotencyStore.get(key);
  if (!entry) return null;
  if (entry.expiresAt < Date.now()) {
    idempotencyStore.delete(key);
    return null;
  }
  return entry.requestId;
}

export function setCachedIdempotency(key: string | undefined, requestId: string): void {
  if (!key) return;
  idempotencyStore.set(key, {
    requestId,
    expiresAt: Date.now() + 15 * 60 * 1000,
  });
}

export async function verifyTurnstileToken(
  token: string | undefined,
  remoteIp: string
): Promise<{ ok: boolean; reason?: string }> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    return { ok: false, reason: 'Turnstile server secret is not configured.' };
  }
  if (!token) {
    return { ok: false, reason: 'Verification challenge token is missing.' };
  }

  try {
    const formData = new URLSearchParams();
    formData.append('secret', secret);
    formData.append('response', token);
    if (remoteIp && remoteIp !== 'unknown') {
      formData.append('remoteip', remoteIp);
    }

    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: formData.toString(),
    });

    if (!res.ok) {
      return { ok: false, reason: 'Turnstile verification service error.' };
    }
    const data = (await res.json()) as { success?: boolean };
    return data.success ? { ok: true } : { ok: false, reason: 'Verification check failed.' };
  } catch {
    return { ok: false, reason: 'Unable to reach verification service.' };
  }
}
