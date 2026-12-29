// Stripe Checkout for the one-time $5 Hive Premium purchase.
// No Stripe SDK dependency: plain form-encoded API calls.
// Env: STRIPE_SECRET_KEY (required), STRIPE_PRICE_ID (optional; inline
// price_data used otherwise). Without the key this returns 503 and the UI
// shows a "coming soon" state — the game works fully unconfigured.
import { NextRequest, NextResponse } from "next/server";
import { stripeKey, logStripeError, logStripeFetchError } from "./stripe";
import { premiumEnabled } from "../../premium-config";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  if (!premiumEnabled) {
    return NextResponse.json({ error: "Premium is not available right now." }, { status: 503 });
  }
  const key = stripeKey();
  if (!key) {
    return NextResponse.json({ error: "Premium checkout is coming soon." }, { status: 503 });
  }
  const origin = request.nextUrl.origin;
  const form = new URLSearchParams({
    mode: "payment",
    success_url: `${origin}/api/checkout/verify?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/?premium=cancelled`,
    "metadata[product]": "hive-premium",
  });
  if (process.env.STRIPE_PRICE_ID) {
    form.set("line_items[0][price]", process.env.STRIPE_PRICE_ID);
    form.set("line_items[0][quantity]", "1");
  } else {
    form.set("line_items[0][quantity]", "1");
    form.set("line_items[0][price_data][currency]", "usd");
    form.set("line_items[0][price_data][unit_amount]", "500");
    form.set("line_items[0][price_data][product_data][name]", "The Hive Mind Premium");
    form.set("line_items[0][price_data][product_data][description]",
      "One-time payment: remove ads, unlock the archive and unlimited practice.");
  }
  let stripeRes: Response;
  try {
    stripeRes = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
      body: form,
    });
  } catch (error) {
    logStripeFetchError("checkout.create", error);
    return NextResponse.json({ error: "Could not start checkout. Try again." }, { status: 502 });
  }
  const session = await stripeRes.json().catch(() => null);
  if (!stripeRes.ok || !session?.url) {
    logStripeError("checkout.create", stripeRes.status, session);
    return NextResponse.json({ error: "Could not start checkout. Try again." }, { status: 502 });
  }
  return NextResponse.json({ url: session.url });
}
