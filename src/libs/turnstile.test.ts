import { describe, expect, it, vi, afterEach } from 'vitest';
import { NextRequest } from 'next/server';
import { verifyTurnstile } from './turnstile';

const request = new NextRequest('http://localhost/api/auth/login', {
  method: 'POST',
  headers: { 'x-forwarded-for': '203.0.113.7, 10.0.0.1' },
});

function stubSiteverify(success: boolean) {
  const fetchMock = vi.fn().mockResolvedValue(Response.json({ success }));
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

describe('verifyTurnstile', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('is skipped when no secret is configured', async () => {
    vi.stubEnv('TURNSTILE_SECRET_KEY', '');
    await expect(verifyTurnstile(request, {})).resolves.toBeNull();
  });

  it('rejects a missing token without calling Cloudflare', async () => {
    vi.stubEnv('TURNSTILE_SECRET_KEY', 'secret');
    const fetchMock = stubSiteverify(true);

    const res = await verifyTurnstile(request, {});

    expect(res?.status).toBe(403);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('allows a token Cloudflare accepts and forwards the client IP', async () => {
    vi.stubEnv('TURNSTILE_SECRET_KEY', 'secret');
    const fetchMock = stubSiteverify(true);

    await expect(verifyTurnstile(request, { turnstileToken: 'tok' })).resolves.toBeNull();
    expect(String(fetchMock.mock.calls[0][1].body)).toBe('secret=secret&response=tok&remoteip=203.0.113.7');
  });

  it('rejects a token Cloudflare refuses', async () => {
    vi.stubEnv('TURNSTILE_SECRET_KEY', 'secret');
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    stubSiteverify(false);

    const res = await verifyTurnstile(request, { turnstileToken: 'tok' });

    expect(res?.status).toBe(403);
  });

  it('returns 503 when Cloudflare cannot be reached', async () => {
    vi.stubEnv('TURNSTILE_SECRET_KEY', 'secret');
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));

    const res = await verifyTurnstile(request, { turnstileToken: 'tok' });

    expect(res?.status).toBe(503);
  });
});
