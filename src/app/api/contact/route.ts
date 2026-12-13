import { NextRequest } from 'next/server';
import { ZodError } from 'zod';
import { successResponse, errorResponse } from '@/libs/apiHelpers';
import { sendSiteEmail } from '@/libs/email';
import { verifyTurnstile } from '@/libs/turnstile';
import { contactSchema, CONTACT_SUBJECTS } from '@/libs/validations/contact';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = contactSchema.parse(body);

    const blocked = await verifyTurnstile(request, body);
    if (blocked) return blocked;

    const sent = await sendSiteEmail({
      subject: `[Contact] ${CONTACT_SUBJECTS[subject]}`,
      text:    `Name: ${name}\nEmail: ${email}\n\n${message}`,
      replyTo: email,
    });

    if (!sent) {
      return errorResponse(
        'We could not send your message. Please email hello@scriverly.com instead.',
        502,
        'email_failed',
      );
    }

    return successResponse({ sent: true });
  } catch (err) {
    if (err instanceof ZodError) {
      return errorResponse(err.issues[0].message, 422, 'validation_error');
    }
    return errorResponse('An unexpected error occurred.', 500);
  }
}
