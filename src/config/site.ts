/**
 * site.ts
 * -----------------
 * Single source of truth for site-wide identity used by the Metadata API
 * (title template, Open Graph, JSON-LD, sitemap, robots, manifest).
 *
 * @module src/config/site
 */

export const SITE_NAME = "Scriverly";

export const SITE_TITLE = "Scriverly — AI-Powered Academic Writing Assistant";

export const SITE_DESCRIPTION =
  "Write better essays with real-time AI feedback, smart outlines, grammar analysis, and style guidance tailored to your academic level.";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_APP_URL &&
  !process.env.NEXT_PUBLIC_APP_URL.includes("localhost")
    ? process.env.NEXT_PUBLIC_APP_URL
    : "https://www.scriverly.com"
).replace(/\/$/, "");

/**
 * Google Tag Manager container. Override with NEXT_PUBLIC_GTM_ID, or set it
 * to an empty string to turn tags off for a deployment.
 */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-MSW7DH2P";

/**
 * Google Analytics 4 measurement ID, configured directly through gtag.js.
 * Override with NEXT_PUBLIC_GA_ID, or set it to an empty string to turn it off.
 * Don't also add a GA4 tag for this ID inside the GTM container, or every page
 * view is counted twice.
 */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-RV4HPJ4QLR";

/** Tags load only in production builds, so `next dev` never sends hits. */
const TAGS_ALLOWED = process.env.NODE_ENV === "production";

export const GTM_ENABLED = TAGS_ALLOWED && GTM_ID.length > 0;
export const GA_ENABLED = TAGS_ALLOWED && GA_ID.length > 0;

export const SITE_ACCENT_COLOR = "#C8854A";
export const SITE_BACKGROUND_COLOR = "#F9F7F4";
