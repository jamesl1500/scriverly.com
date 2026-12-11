/**
 * GoogleTags.tsx
 * -----------------
 * Google Tag Manager for every route. Render <GoogleTags /> inside <html>
 * (before <body>) and <GoogleTagsNoScript /> as the first child of <body>.
 *
 * Both render nothing unless tags are enabled (see GTM_ID in config/site), so
 * local development does not pollute analytics.
 *
 * @module src/components/analytics/GoogleTags
 */

import Script from 'next/script';
import { GoogleTagManager } from '@next/third-parties/google';
import { GTM_ID, GTM_ENABLED } from '@/config/site';

/**
 * Loads the GTM container after hydration and defines a `gtag()` shim on the
 * shared dataLayer, so tags (and later Consent Mode calls) can use either API.
 */
export function GoogleTags() {
  if (!GTM_ENABLED) return null;

  return (
    <>
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());`}
      </Script>
      <GoogleTagManager gtmId={GTM_ID} />
    </>
  );
}

/** GTM's fallback for visitors with JavaScript disabled. */
export function GoogleTagsNoScript() {
  if (!GTM_ENABLED) return null;

  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(GTM_ID)}`}
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
