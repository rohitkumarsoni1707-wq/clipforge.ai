import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";

/* ── POST /api/webhooks/stripe ──
   Verifies Stripe webhook signature and handles subscription events.
*/
export async function POST(req: NextRequest) {
  const body = await req.text(); // Raw body for signature verification
  const signature = req.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing stripe-signature header" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error("[stripe-webhook] Signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.userId;
        const plan = session.metadata?.plan as "STARTER" | "PRO" | "BUSINESS";
        const interval = session.metadata?.interval || "monthly";

        if (userId && plan) {
          // Update user plan
          await prisma.user.update({
            where: { clerkId: userId },
            data: {
              plan,
              stripeCustomerId: session.customer as string,
              subscriptionId: session.subscription as string,
              subscriptionStatus: "active",
              // Reset credits on plan upgrade
              aiCredits: plan === "PRO" ? 500 : plan === "BUSINESS" ? 2000 : 100,
            },
          });

          // Record payment
          if (session.payment_intent) {
            await prisma.payment.create({
              data: {
                userId: (await prisma.user.findUnique({ where: { clerkId: userId }, select: { id: true } }))!.id,
                stripePaymentId: session.payment_intent as string,
                amount: session.amount_total || 0,
                currency: session.currency || "usd",
                status: "succeeded",
                plan,
                interval,
              },
            });
          }
        }
        break;
      }

      case "invoice.paid": {
        const invoice = event.data.object as Stripe.Invoice;
        const customerId = invoice.customer as string;
        await prisma.user.update({
          where: { stripeCustomerId: customerId },
          data: { subscriptionStatus: "active" },
        });
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        const customerId = invoice.customer as string;
        await prisma.user.update({
          where: { stripeCustomerId: customerId },
          data: { subscriptionStatus: "past_due" },
        });
        break;
      }

      case "customer.subscription.updated": {
        const sub = event.data.object as Stripe.Subscription;
        const customerId = sub.customer as string;
        await prisma.user.update({
          where: { stripeCustomerId: customerId },
          data: { subscriptionStatus: sub.status },
        });
        break;
      }

      case "customer.subscription.deleted": {
        const sub = event.data.object as Stripe.Subscription;
        const customerId = sub.customer as string;
        // Downgrade to free plan
        await prisma.user.update({
          where: { stripeCustomerId: customerId },
          data: {
            plan: "FREE",
            subscriptionId: null,
            subscriptionStatus: "canceled",
            aiCredits: 10,
          },
        });
        break;
      }

      default:
        // Ignore other event types
        break;
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("[stripe-webhook] Processing error:", error);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
