import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { NextRequest } from 'next/server';
import { POST } from './route';
import { POST as postFeedback } from '../feedback/route';

const fetchMock = vi.fn();

function makeRequest(body: unknown) {
  return new NextRequest('http://localhost/api/contact', {
    method: 'POST',
    body: JSON.stringify(body),
  });
}

const validBody = { name: 'Jane', email: 'jane@example.com', subject: 'bug', message: 'It broke.' };
const sentEmail = () => JSON.parse(fetchMock.mock.calls[0][1].body);

describe('contact and feedback routes', () => {
  beforeEach(() => {
    fetchMock.mockReset().mockResolvedValue(Response.json({ id: 'email-1' }));
    vi.stubGlobal('fetch', fetchMock);
    vi.stubEnv('RESEND_API_KEY', 'test-key');
    vi.stubEnv('TURNSTILE_SECRET_KEY', '');
    vi.stubEnv('CONTACT_TO_EMAIL', '');
    vi.stubEnv('CONTACT_FROM_EMAIL', '');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('emails a contact message with the visitor as reply-to', async () => {
    const res = await POST(makeRequest(validBody));

    expect(res.status).toBe(200);
    expect(sentEmail()).toMatchObject({
      to:       'hello@scriverly.com',
      reply_to: 'jane@example.com',
      subject:  '[Contact] Bug report',
    });
  });

  it('emails anonymous feedback without a reply-to', async () => {
    const res = await postFeedback(makeRequest({ type: 'ux', message: 'Nice.', email: '' }));

    expect(res.status).toBe(200);
    expect(sentEmail().subject).toBe('[Feedback] UX or design suggestion');
    expect(sentEmail()).not.toHaveProperty('reply_to');
  });

  it('rejects an invalid submission without sending', async () => {
    const res = await POST(makeRequest({ ...validBody, subject: 'nope' }));

    expect(res.status).toBe(422);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('does not send when the Turnstile token is missing', async () => {
    vi.stubEnv('TURNSTILE_SECRET_KEY', 'secret');

    const res = await POST(makeRequest(validBody));

    expect(res.status).toBe(403);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('reports failure when Resend rejects the email', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    fetchMock.mockResolvedValue(new Response('nope', { status: 403 }));

    const res = await POST(makeRequest(validBody));

    expect(res.status).toBe(502);
  });
});
