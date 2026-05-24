import { NextRequest, NextResponse } from "next/server";

// POST /api/stripe/checkout — create Stripe checkout session
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { plan, billing, userId, email } = body;

    if (!plan || !["pro", "business"].includes(plan)) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    const prices = {
      pro: {
        monthly: "price_pro_monthly",   // Stripe Price ID
        annual: "price_pro_annual",
      },
      business: {
        monthly: "price_business_monthly",
        annual: "price_business_annual",
      },
    };

    // In production:
    // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
    // const session = await stripe.checkout.sessions.create({
    //   customer_email: email,
    //   line_items: [{ price: prices[plan][billing], quantity: 1 }],
    //   mode: "subscription",
    //   success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?upgrade=success`,
    //   cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/settings?tab=billing`,
    //   metadata: { userId, plan },
    //   allow_promotion_codes: true,
    // });
    // return NextResponse.json({ url: session.url });

    // Mock response
    return NextResponse.json({
      url: "https://checkout.stripe.com/demo-session",
      sessionId: `cs_demo_${Date.now()}`,
    });
  } catch (error) {
    console.error("Stripe error:", error);
    return NextResponse.json({ error: "Checkout failed" }, { status: 500 });
  }
}
