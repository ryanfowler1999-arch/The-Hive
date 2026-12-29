// Stripe success landing: verify the session really paid, then set the
// signed premium cookie and bounce back to the game. Never trusts the
// redirect alone — payment_status comes from Stripe's API.
import { NextRequest, NextResponse } from "next/server";
import { makePremiumToken, premiumCookieMaxAgeSeconds, premiumCookieName } from "../../hive/premium";
import { stripeKey, logStripeError, logStripeFetchError } from "../stripe";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const origin = request.nextUrl.origin;
  const fail = NextResponse.redirect(`${origin}/?premium=failed`);
  const key = stripeKey();
  const secret = process.env.HIVE_GAME_SECRET;
  const sessionId = request.nextUrl.searchParams.get("session_id");
  if (!key || !secret || !sessionId) return fail;

  let stripeRes: Response;
  try {
    stripeRes = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`, {
      headers: { Authorization: `Bearer ${key}` },
    });
  } catch (error) {
    logStripeFetchError("checkout.verify", error);
    return fail;
  }
  const session = await stripeRes.json().catch(() => null);
  if (!stripeRes.ok) {
    logStripeError("checkout.verify", stripeRes.status, session);
    return fail;
  }
  if (session?.payment_status !== "paid" || session?.metadata?.product !== "hive-premium") {
    return fail;
  }
  const result = NextResponse.redirect(`${origin}/?premium=active`);
  result.cookies.set(premiumCookieName, makePremiumToken(secret, Date.now()), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: premiumCookieMaxAgeSeconds,
  });
  return result;
}
