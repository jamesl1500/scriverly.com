/**
 * billingClient.ts
 * -----------------
 * Browser helper for starting Stripe Checkout. The checkout route is POST-only
 * and answers with a 303 to Stripe, so a real form submission is used: the
 * browser follows the redirect itself.
 *
 * @module src/libs/billingClient
 */

export function startCheckout(): void {
  const form = document.createElement('form');
  form.method = 'POST';
  form.action = '/api/billing/checkout';
  form.hidden = true;
  document.body.appendChild(form);
  form.submit();
}
