import { describe, it, expect, vi, afterEach } from 'vitest';
import { startCheckout } from './billingClient';

describe('startCheckout', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = '';
  });

  it('submits a POST form to the checkout route', () => {
    const submit = vi.spyOn(HTMLFormElement.prototype, 'submit').mockImplementation(() => {});

    startCheckout();

    const form = document.querySelector('form');
    expect(form?.method).toBe('post');
    expect(form?.getAttribute('action')).toBe('/api/billing/checkout');
    expect(submit).toHaveBeenCalledOnce();
  });
});
