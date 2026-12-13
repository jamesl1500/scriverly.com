import { NextRequest } from 'next/server';
import { errorResponse } from '@/libs/apiHelpers';

const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

/**
 * Checks the Cloudflare Turnstile token sent with a public form request.
 * Returns the error response to send back, or null when the request may proceed.
 *
 * The check is off when TURNSTILE_SECRET_KEY is unset (local development, CI).
 */
export async function verifyTurnstile(request: NextRequest, body: unknown) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return null;

  const token = (body as { turnstileToken?: unknown } | null)?.turnstileToken;
  const failed = () =>
    errorResponse('Security check failed. Please try again.', 403, 'captcha_failed');

  // Cloudflare tokens are at most 2048 characters.
  if (typeof token !== 'string' || !token || token.length > 2048) return failed();

  const form = new URLSearchParams({ secret, response: token });
  const ip =
    request.headers.get('cf-connecting-ip') ??
    request.headers.get('x-forwarded-for')?.split(',')[0].trim();
  if (ip) form.set('remoteip', ip);

  try {
    const res = await fetch(SITEVERIFY_URL, {
      method: 'POST',
      body: form,
      signal: AbortSignal.timeout(5000),
    });
    const result: { success: boolean; 'error-codes'?: string[] } = await res.json();
    if (result.success) return null;
    console.warn('Turnstile rejected a request:', result['error-codes']);
    return failed();
  } catch (err) {
    console.error('Turnstile verification is unreachable:', err);
    return errorResponse(
      'We could not run the security check. Please try again.',
      503,
      'captcha_unavailable',
    );
  }
}
