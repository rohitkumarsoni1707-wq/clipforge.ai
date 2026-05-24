import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import {
  createCheckoutSession,
  getOrCreateStripeCustomer,
  STRIPE_PRICE_IDS,
} from "@/lib/stripe";

/* ── POST /api/payments/checkout ──
   Creates a Stripe Checkout Session for plan subscription.
*/
export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const user = await prisma.user.findUnique({ where: { clerkId: userId } });
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    const body = await req.json();
    const { plan, interval = "monthly", couponCode } = body;

    // Validate plan
    const validPlans = ["STARTER", "PRO", "BUSINESS"] as const;
    if (!validPlans.includes(plan)) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    // Get price ID
    const priceId = STRIPE_PRICE_IDS[plan as keyof typeof STRIPE_PRICE_IDS]?.[interval as "monthly" | "yearly"];
    if (!priceId) {
      return NextResponse.json({ error: "Price not configured" }, { status: 500 });
    }

    // Get or create Stripe customer
    const customerId = await getOrCreateStripeCustomer(user.email, user.name || undefined);

    // Update user with customer ID
    await prisma.user.update({
      where: { id: user.id },
      data: { stripeCustomerId: customerId },
    });

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    // Create checkout session
    const session = await createCheckoutSession({
      customerId,
      priceId,
      successUrl: `${baseUrl}/dashboard?upgraded=true`,
      cancelUrl: `${baseUrl}/billing`,
      couponCode,
      metadata: {
        userId: userId,
        plan,
        interval,
      },
    });

    return NextResponse.json({ data: { url: session.url } });
  } catch (error) {
    console.error("[payments/checkout] Error:", error);
    return NextResponse.json({ error: "Failed to create checkout session" }, { status: 500 });
  }
}
