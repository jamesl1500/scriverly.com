const RESEND_URL = 'https://api.resend.com/emails';

interface SiteEmail {
  subject:  string;
  text:     string;
  /** The visitor's address, so a reply goes to them. */
  replyTo?: string;
}

/**
 * Emails a website form submission to the team through Resend.
 * Returns false (and logs why) when it could not be sent.
 *
 * The sender must be on a domain verified in Resend. CONTACT_FROM_EMAIL and
 * CONTACT_TO_EMAIL override the defaults.
 */
export async function sendSiteEmail({ subject, text, replyTo }: SiteEmail): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('Email not sent: RESEND_API_KEY is not set.');
    return false;
  }

  try {
    const res = await fetch(RESEND_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || 'Scriverly <noreply@scriverly.com>',
        to:   process.env.CONTACT_TO_EMAIL || 'hello@scriverly.com',
        subject,
        text,
        ...(replyTo && { reply_to: replyTo }),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) return true;
    console.error('Resend rejected an email:', res.status, await res.text());
  } catch (err) {
    console.error('Resend is unreachable:', err);
  }
  return false;
}
