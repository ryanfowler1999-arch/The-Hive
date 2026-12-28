# Hive Premium ($5) — Stripe setup for Ryan

Code is done and safe unconfigured: without Stripe env vars the site works
fully and the premium button reads "Premium coming soon."

## What premium does
- One-time $5 payment via Stripe Checkout (no subscription).
- On verified payment, `/api/checkout/verify` sets a signed, httpOnly
  `hive-premium-v1` cookie (~10-year expiry) on that browser.
- Premium hides house-ad slots and unlocks archive (past boards by date)
  and unlimited practice. No accounts: clearing cookies / new device
  removes premium (terms page tells buyers to keep their Stripe receipt).

## Ryan's steps (~15 min)
1. Create a Stripe account at stripe.com (or sign in), complete activation
   (business details + bank account for payouts).
2. Optional but tidy: Products → Add product "The Hive Mind Premium",
   one-time price $5.00 USD. Copy the price ID (`price_...`).
   Skip this and the code creates the $5 price inline instead.
3. Developers → API keys: copy the **secret key** (`sk_live_...`).
   Test first with `sk_test_...` + test card 4242 4242 4242 4242.
4. Vercel → the-hive project → Settings → Environment Variables
   (Production + Preview):
   - `STRIPE_SECRET_KEY` = the secret key
   - `STRIPE_PRICE_ID` = price ID (only if you made a product in step 2)
   - `HIVE_GAME_SECRET` must already be set (it is, for the game).
5. Redeploy (push/merge triggers it, or Vercel → Deployments → Redeploy).
6. Test: buy premium with a test key first; confirm ads disappear and
   archive/practice unlock; then swap in the live key and redeploy.

## Notes
- Stripe fee on $5 ≈ $0.45 (2.9% + 30¢), so ~$4.55 net per sale.
- No webhook needed: entitlement is granted on the verified success
  redirect. Edge case: buyer pays but closes tab before redirect lands —
  they keep the Stripe receipt; support path is in the terms.
- Refunds: Stripe dashboard → Payments → Refund. Terms promise 14-day
  refunds. Refunding does not revoke the cookie automatically.
