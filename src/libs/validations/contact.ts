import { z } from 'zod';

export const CONTACT_SUBJECTS = {
  general: 'General inquiry',
  account: 'Account or billing',
  bug:     'Bug report',
  feature: 'Feature request',
  privacy: 'Privacy or data',
  other:   'Other',
} as const;

export const FEEDBACK_TYPES = {
  bug:     'Bug report',
  feature: 'Feature request',
  ux:      'UX or design suggestion',
  content: 'Content or AI feedback quality',
  other:   'Other',
} as const;

export const MAX_MESSAGE_CHARS = 5000;

const message = z
  .string()
  .trim()
  .min(1, 'Enter a message')
  .max(MAX_MESSAGE_CHARS, `Keep your message under ${MAX_MESSAGE_CHARS} characters`);
const email = z.string().trim().max(254).email('Enter a valid email address');

export const contactSchema = z.object({
  name:    z.string().trim().min(1, 'Enter your name').max(100),
  email,
  subject: z.enum(Object.keys(CONTACT_SUBJECTS) as [keyof typeof CONTACT_SUBJECTS], 'Select a subject'),
  message,
});

export const feedbackSchema = z.object({
  type:  z.enum(Object.keys(FEEDBACK_TYPES) as [keyof typeof FEEDBACK_TYPES], 'Select a feedback type'),
  message,
  email: z.union([z.literal(''), email]).optional(),
});
