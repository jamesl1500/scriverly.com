import { describe, it, expect, vi, beforeEach } from 'vitest';
import { NextRequest } from 'next/server';

const update = vi.fn();
const eq = vi.fn();
const constructEvent = vi.fn();
const retrieve = vi.fn();

vi.mock('@/libs/supabase/server', () => ({
  createSupabaseServiceClient: () => ({
    from: () => ({ update: (fields: unknown) => { update(fields); return { eq }; } }),
  }),
}));
vi.mock('@/libs/stripe', () => ({
  default: () => ({
    webhooks: { constructEvent },
    subscriptions: { retrieve },
  }),
}));

import { POST } from './route';

const PERIOD_END = 1_800_000_000;

function sub(overrides: Record<string, unknown> = {}) {
  return {
    id: 'sub_1',
    status: 'active',
    cancel_at_period_end: false,
    items: { data: [{ current_period_end: PERIOD_END }] },
    ...overrides,
  };
}

async function send(event: unknown) {
  constructEvent.mockReturnValue(event);
  return POST(new NextRequest('http://localhost/api/billing/webhook', {
    method: 'POST',
    headers: { 'stripe-signature': 'sig' },
    body: '{}',
  }));
}

describe('POST /api/billing/webhook', () => {
  beforeEach(() => {
    vi.stubEnv('STRIPE_WEBHOOK_SECRET', 'whsec_test');
    update.mockReset();
    eq.mockReset().mockResolvedValue({ error: null });
    retrieve.mockReset();
  });

  it('customer.subscription.updated keeps Premium and records a scheduled cancellation', async () => {
    const res = await send({ type: 'customer.subscription.updated', data: { object: sub({ cancel_at_period_end: true }) } });

    expect(res.status).toBe(200);
    expect(update).toHaveBeenCalledWith({
      plan: 'premium',
      plan_expires_at: new Date(PERIOD_END * 1000).toISOString(),
    });
    expect(eq).toHaveBeenCalledWith('stripe_subscription_id', 'sub_1');
  });

  it('customer.subscription.updated clears the expiry when a cancellation is undone', async () => {
    await send({ type: 'customer.subscription.updated', data: { object: sub() } });
    expect(update).toHaveBeenCalledWith({ plan: 'premium', plan_expires_at: null });
  });

  it('customer.subscription.updated downgrades an unpaid subscription', async () => {
    await send({ type: 'customer.subscription.updated', data: { object: sub({ status: 'unpaid' }) } });
    expect(update).toHaveBeenCalledWith({ plan: 'free', stripe_subscription_id: null, plan_expires_at: null });
  });

  it('customer.subscription.updated ignores past_due', async () => {
    await send({ type: 'customer.subscription.updated', data: { object: sub({ status: 'past_due' }) } });
    expect(update).not.toHaveBeenCalled();
  });

  it('invoice.paid clears the grace period from the live subscription', async () => {
    retrieve.mockResolvedValue(sub());
    const res = await send({
      type: 'invoice.paid',
      data: { object: { parent: { subscription_details: { subscription: 'sub_1' } } } },
    });

    expect(res.status).toBe(200);
    expect(retrieve).toHaveBeenCalledWith('sub_1');
    expect(update).toHaveBeenCalledWith({ plan: 'premium', plan_expires_at: null });
  });

  it('invoice.paid preserves a pending cancellation', async () => {
    retrieve.mockResolvedValue(sub({ cancel_at_period_end: true }));
    await send({
      type: 'invoice.paid',
      data: { object: { parent: { subscription_details: { subscription: 'sub_1' } } } },
    });

    expect(update).toHaveBeenCalledWith({
      plan: 'premium',
      plan_expires_at: new Date(PERIOD_END * 1000).toISOString(),
    });
  });

  it('invoice.paid without a subscription (one-off invoice) does nothing', async () => {
    await send({ type: 'invoice.paid', data: { object: { parent: null } } });
    expect(retrieve).not.toHaveBeenCalled();
    expect(update).not.toHaveBeenCalled();
  });
});
