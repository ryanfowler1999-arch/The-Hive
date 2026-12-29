// Hive Premium feature flag. Premium purchase UI/entry points stay
// hidden until NEXT_PUBLIC_PREMIUM_ENABLED is explicitly "true"/"1"
// (set in Vercel + redeploy once ads are live). Default OFF: no upsell,
// no paywall prompts, archive/practice free for everyone, and an
// existing premium cookie is still honored (ads off). Checkout code
// and STRIPE_SECRET_KEY stay intact for re-enabling.
export function resolvePremiumEnabled(value: string | undefined | null): boolean {
  if (!value) return false;
  const normalized = value.trim().toLowerCase();
  return normalized === "true" || normalized === "1";
}

export const premiumEnabled = resolvePremiumEnabled(
  process.env.NEXT_PUBLIC_PREMIUM_ENABLED,
);
