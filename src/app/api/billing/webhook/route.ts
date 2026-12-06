import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import getStripe from '@/libs/stripe';
import { createSupabaseServiceClient } from '@/libs/supabase/server';

// Stripe requires the raw body for signature verification — disable body parsing
export const runtime = 'nodejs';

/** Profile columns that mirror a Stripe subscription's current state. */
function profileFieldsFor(sub: Stripe.Subscription) {
  switch (sub.status) {
    case 'active':
    case 'trialing': {
      // A scheduled cancellation keeps Premium until the paid period ends.
      const periodEnd = sub.items.data[0]?.current_period_end;
      const endsAt = sub.cancel_at_period_end && periodEnd
        ? new Date(periodEnd * 1000).toISOString()
        : null;
      return { plan: 'premium', plan_expires_at: endsAt };
    }
    case 'unpaid':
    case 'canceled':
    case 'incomplete_expired':
      return { plan: 'free', stripe_subscription_id: null, plan_expires_at: null };
    default:
      // past_due / incomplete / paused: leave the plan alone. The grace period
      // is set by invoice.payment_failed and cleared by invoice.paid.
      return null;
  }
}

function invoiceSubscriptionId(invoice: Stripe.Invoice): string | null {
  const sub = invoice.parent?.subscription_details?.subscription;
  return typeof sub === 'string' ? sub : (sub?.id ?? null);
}

export async function POST(request: NextRequest) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    console.error('[billing/webhook] STRIPE_WEBHOOK_SECRET not set');
    return NextResponse.json({ error: 'Webhook not configured' }, { status: 500 });
  }

  const signature = request.headers.get('stripe-signature');
  if (!signature) {
    return NextResponse.json({ error: 'Missing signature' }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    const rawBody = await request.text();
    event = getStripe().webhooks.constructEvent(rawBody, signature, secret);
  } catch (err) {
    console.error('[billing/webhook] Signature verification failed:', err);
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  const supabase = createSupabaseServiceClient();

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        const supabaseUserId = session.metadata?.supabase_user_id;
        if (!supabaseUserId || session.mode !== 'subscription') break;

        await supabase
          .from('profiles')
          .update({
            plan:                    'premium',
            stripe_customer_id:      session.customer as string,
            stripe_subscription_id:  session.subscription as string,
            plan_expires_at:         null,
          })
          .eq('user_id', supabaseUserId);
        break;
      }

      case 'customer.subscription.deleted': {
        const sub = event.data.object as Stripe.Subscription;
        await supabase
          .from('profiles')
          .update({
            plan:                   'free',
            stripe_subscription_id: null,
            plan_expires_at:        null,
          })
          .eq('stripe_subscription_id', sub.id);
        break;
      }

      case 'invoice.payment_failed': {
        // Grace period: mark plan_expires_at 3 days from now
        // Stripe will retry; if it ultimately fails, subscription.deleted fires
        const invoice = event.data.object as Stripe.Invoice;
        const subId   = invoiceSubscriptionId(invoice);
        if (!subId) break;

        const expiresAt = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString();
        await supabase
          .from('profiles')
          .update({ plan_expires_at: expiresAt })
          .eq('stripe_subscription_id', subId);
        break;
      }

      case 'invoice.paid': {
        // Payment succeeded (including a successful retry): resync from the
        // subscription so the grace period clears without losing a pending cancel.
        const subId = invoiceSubscriptionId(event.data.object as Stripe.Invoice);
        if (!subId) break;

        const sub = await getStripe().subscriptions.retrieve(subId);
        const fields = profileFieldsFor(sub);
        if (!fields) break;

        await supabase.from('profiles').update(fields).eq('stripe_subscription_id', sub.id);
        break;
      }

      case 'customer.subscription.updated': {
        const sub = event.data.object as Stripe.Subscription;
        const fields = profileFieldsFor(sub);
        if (!fields) break;

        await supabase.from('profiles').update(fields).eq('stripe_subscription_id', sub.id);
        break;
      }

      default:
        // Ignore unhandled event types
        break;
    }
  } catch (err) {
    console.error(`[billing/webhook] Error handling ${event.type}:`, err);
    return NextResponse.json({ error: 'Handler error' }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
