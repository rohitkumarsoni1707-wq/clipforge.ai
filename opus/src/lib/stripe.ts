import Stripe from "stripe";

/* ── Stripe Server Client ── */
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_placeholder", {
  apiVersion: "2026-04-22.dahlia" as any,
  typescript: true,
});

/* ── Plan Price IDs from Stripe Dashboard ── */
export const STRIPE_PRICE_IDS = {
  STARTER: {
    monthly: process.env.STRIPE_STARTER_MONTHLY_PRICE_ID!,
    yearly: process.env.STRIPE_STARTER_YEARLY_PRICE_ID!,
  },
  PRO: {
    monthly: process.env.STRIPE_PRO_MONTHLY_PRICE_ID!,
    yearly: process.env.STRIPE_PRO_YEARLY_PRICE_ID!,
  },
  BUSINESS: {
    monthly: process.env.STRIPE_BUSINESS_MONTHLY_PRICE_ID!,
    yearly: process.env.STRIPE_BUSINESS_YEARLY_PRICE_ID!,
  },
} as const;

/** Create or retrieve a Stripe customer by email */
export async function getOrCreateStripeCustomer(
  email: string,
  name?: string
): Promise<string> {
  const existing = await stripe.customers.list({ email, limit: 1 });
  if (existing.data.length > 0) return existing.data[0].id;

  const customer = await stripe.customers.create({ email, name });
  return customer.id;
}

/** Create a Stripe Checkout Session for subscriptions */
export async function createCheckoutSession({
  customerId,
  priceId,
  successUrl,
  cancelUrl,
  couponCode,
  metadata,
}: {
  customerId: string;
  priceId: string;
  successUrl: string;
  cancelUrl: string;
  couponCode?: string;
  metadata?: Record<string, string>;
}) {
  const params: Stripe.Checkout.SessionCreateParams = {
    customer: customerId,
    payment_method_types: ["card"],
    line_items: [{ price: priceId, quantity: 1 }],
    mode: "subscription",
    success_url: successUrl,
    cancel_url: cancelUrl,
    metadata,
    subscription_data: { metadata: metadata ?? {} },
  };

  if (couponCode) {
    // Validate coupon exists before applying
    try {
      const coupon = await stripe.coupons.retrieve(couponCode);
      if (coupon.valid) params.discounts = [{ coupon: couponCode }];
    } catch {}
  }

  return stripe.checkout.sessions.create(params);
}

/** Create a Stripe Customer Portal session */
export async function createPortalSession(
  customerId: string,
  returnUrl: string
) {
  return stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  });
}
