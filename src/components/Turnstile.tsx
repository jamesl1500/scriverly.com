'use client';

import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

interface TurnstileApi {
  render(container: HTMLElement, options: Record<string, unknown>): string;
  remove(widgetId: string): void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

function TurnstileWidget({ onToken }: { onToken: (token: string | null) => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!ready || !containerRef.current || !window.turnstile) return;
    const id = window.turnstile.render(containerRef.current, {
      sitekey: SITE_KEY,
      theme: 'light',
      size: 'flexible',
      callback: (token: string) => onToken(token),
      'expired-callback': () => onToken(null),
      'error-callback': () => onToken(null),
    });
    return () => window.turnstile?.remove(id);
  }, [ready, onToken]);

  return (
    <>
      {/* onReady also fires on re-mounts, when the script is already loaded. */}
      <Script src={SCRIPT_URL} strategy="afterInteractive" onReady={() => setReady(true)} />
      <div ref={containerRef} />
    </>
  );
}

/**
 * Turnstile state for one form. Render `widget` inside the form, send `token`
 * with the request, and call `reset` after a failed attempt because each token
 * can only be verified once. Without a site key the widget is not rendered.
 */
export function useTurnstile() {
  const [token, setToken] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  return {
    token: token ?? undefined,
    isPending: Boolean(SITE_KEY) && !token,
    widget: SITE_KEY ? <TurnstileWidget key={attempt} onToken={setToken} /> : null,
    reset() {
      setToken(null);
      setAttempt((n) => n + 1);
    },
  };
}

export const TURNSTILE_PENDING_MESSAGE = 'Please complete the security check, then try again.';
