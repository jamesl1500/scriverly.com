'use client';

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import apiClient from '@/libs/apiClient';
import { getAuthError } from '@/services/authService';
import { useTurnstile, TURNSTILE_PENDING_MESSAGE } from '@/components/Turnstile';
import { CONTACT_SUBJECTS, MAX_MESSAGE_CHARS } from '@/libs/validations/contact';
import page from '@/styles/pages/marketing.module.scss';

const SUBJECTS = [
  { value: '', label: 'Select a subject…' },
  ...Object.entries(CONTACT_SUBJECTS).map(([value, label]) => ({ value, label })),
];

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const turnstile = useTurnstile();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !subject || !message.trim()) {
      setError('Please fill in all fields before submitting.');
      return;
    }

    // Basic email format check
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (turnstile.isPending) {
      setError(TURNSTILE_PENDING_MESSAGE);
      return;
    }

    setSubmitting(true);
    try {
      await apiClient.post('/contact', { name, email, subject, message, turnstileToken: turnstile.token });
      setSubmitted(true);
    } catch (err) {
      setError(getAuthError(err));
      turnstile.reset();
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className={page.contactSuccess} role="status">
        <CheckCircle2 size={20} aria-hidden="true" />
        <span>
          Thanks for reaching out! We&apos;ve received your message and will get back to you within
          1–2 business days.
        </span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={page.contactForm}>
      <div className={page.contactFormRow}>
        <div className={page.contactField}>
          <label htmlFor="contact-name" className={page.contactLabel}>Full name</label>
          <input
            id="contact-name"
            type="text"
            className={page.contactInput}
            placeholder="Jane Smith"
            value={name}
            onChange={e => setName(e.target.value)}
            autoComplete="name"
            required
          />
        </div>
        <div className={page.contactField}>
          <label htmlFor="contact-email" className={page.contactLabel}>Email address</label>
          <input
            id="contact-email"
            type="email"
            className={page.contactInput}
            placeholder="jane@example.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
        </div>
      </div>

      <div className={page.contactField}>
        <label htmlFor="contact-subject" className={page.contactLabel}>Subject</label>
        <select
          id="contact-subject"
          className={page.contactInput}
          value={subject}
          onChange={e => setSubject(e.target.value)}
          required
        >
          {SUBJECTS.map(s => (
            <option key={s.value} value={s.value} disabled={s.value === ''}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      <div className={page.contactField}>
        <label htmlFor="contact-message" className={page.contactLabel}>Message</label>
        <textarea
          id="contact-message"
          className={page.contactTextarea}
          placeholder="Tell us how we can help…"
          value={message}
          onChange={e => setMessage(e.target.value)}
          rows={6}
          maxLength={MAX_MESSAGE_CHARS}
          required
        />
      </div>

      {turnstile.widget}

      {error && <p className={page.contactError} role="alert">{error}</p>}

      <button
        type="submit"
        className={page.contactSubmit}
        disabled={submitting}
      >
        {submitting ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
