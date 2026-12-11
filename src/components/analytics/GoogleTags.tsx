/**
 * GoogleTags.tsx
 * -----------------
 * Google Tag Manager and Google Analytics 4 for every route. Render
 * <GoogleTags /> inside <html> (before <body>) and <GoogleTagsNoScript /> as
 * the first child of <body>.
 *
 * Each renders nothing unless its tag is enabled (see GTM_ID and GA_ID in
 * config/site), so local development does not pollute analytics.
 *
 * @module src/components/analytics/GoogleTags
 */

import Script from 'next/script';
import { GoogleTagManager } from '@next/third-parties/google';
import { GA_ENABLED, GA_ID, GTM_ENABLED, GTM_ID } from '@/config/site';

/**
 * Defines a `gtag()` shim on the shared dataLayer, configures GA4 when
 * enabled, and loads the GTM container. GTM and gtag.js share one dataLayer,
 * so tags (and later Consent Mode calls) can use either API.
 */
export function GoogleTags() {
  if (!GTM_ENABLED && !GA_ENABLED) return null;

  const gaConfig = GA_ENABLED ? `\ngtag('config', ${JSON.stringify(GA_ID)});` : '';

  return (
    <>
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());${gaConfig}`}
      </Script>
      {GA_ENABLED && (
        <Script
          id="gtag-js"
          src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`}
          strategy="afterInteractive"
        />
      )}
      {GTM_ENABLED && <GoogleTagManager gtmId={GTM_ID} />}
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
