/**
 * funnel.ts
 * -----------------
 * Builds signup links that carry attribution, so every marketing call to
 * action records which page (and plan intent) sent the visitor.
 *
 * @module src/libs/funnel
 */

export interface SignupHrefOptions {
  /** Where the click came from, e.g. 'pricing', 'home-hero', 'for-students'. */
  source: string;
  /** Plan the visitor showed interest in. Free is the default and is omitted. */
  plan?: 'free' | 'premium';
}

/** Returns '/signup' with `source` (and `plan` when not free) as query params. */
export function signupHref({ source, plan }: SignupHrefOptions): string {
  const params = new URLSearchParams({ source });
  if (plan && plan !== 'free') params.set('plan', plan);
  return `/signup?${params.toString()}`;
}
