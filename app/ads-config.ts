// ===== Hive ads (Build D: Google AdSense) =================================
// Pure config helpers shared by the client ad slots (app/ads.tsx), the
// /ads.txt route (app/ads.txt/route.ts), and the root layout consent stub.
// No env is read here: callers pass the raw NEXT_PUBLIC_* values so Next can
// inline them statically in the client bundle. Setup guide: docs-adsense.md.
//
// Env vars (all optional; anything missing/invalid = house-promo fallback):
//   NEXT_PUBLIC_ADSENSE_CLIENT_ID          ca-pub-<digits>
//   NEXT_PUBLIC_ADSENSE_SLOT_RESULTS       numeric ad-unit slot id
//   NEXT_PUBLIC_ADSENSE_SLOT_INTERSTITIAL  numeric ad-unit slot id

/**
 * Ryan's AdSense publisher id (obtained Dec 29, 2026). Public by design —
 * it appears in /ads.txt and page source. Used as the default so site
 * verification (ads.txt + google-adsense-account meta) works without a
 * Vercel env var; NEXT_PUBLIC_ADSENSE_CLIENT_ID overrides it if set.
 */
export const DEFAULT_ADSENSE_CLIENT_ID = "ca-pub-9852834495716504";

/** Valid AdSense client id ("ca-pub-…"), or null if unset/malformed. */
export function parseAdsenseClientId(raw: string | null | undefined): string | null {
  const value = raw?.trim();
  return value && /^ca-pub-\d{6,}$/.test(value) ? value : null;
}

/** Env client id if valid, else Ryan's default publisher id above. */
export function resolveAdsenseClientId(raw: string | null | undefined): string {
  return parseAdsenseClientId(raw) ?? DEFAULT_ADSENSE_CLIENT_ID;
}

/** Valid numeric ad-unit slot id, or null if unset/malformed. */
export function parseAdsenseSlotId(raw: string | null | undefined): string | null {
  const value = raw?.trim();
  return value && /^\d{6,}$/.test(value) ? value : null;
}

/**
 * The AdSense loader URL for Google's code-snippet site verification.
 * The root layout includes this script whenever a client id resolves,
 * even before any ad-unit slot ids exist. Loading it alone does not
 * enable Auto ads (no enable_page_level_ads anywhere) and shows no ads
 * until an <ins class="adsbygoogle"> unit is pushed in app/ads.tsx.
 */
export function adsenseScriptSrc(clientId: string): string {
  return `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${clientId}`;
}

/** "ca-pub-123…" -> "pub-123…" (the form ads.txt expects). */
export function publisherIdFromClientId(clientId: string): string {
  return clientId.replace(/^ca-/, "");
}

/** The single authorized-sellers line Google expects in /ads.txt. */
export function adsTxtLine(clientId: string): string {
  return `google.com, ${publisherIdFromClientId(clientId)}, DIRECT, f08c47fec0942fa0`;
}

// EEA + UK + Switzerland: regions where Google requires a certified CMP
// (IAB TCF) before personalized ads may serve.
export const ADSENSE_CONSENT_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR",
  "HU", "IS", "IE", "IT", "LV", "LI", "LT", "LU", "MT", "NL", "NO", "PL",
  "PT", "RO", "SK", "SI", "ES", "SE", "GB", "CH",
] as const;

/**
 * Google Consent Mode v2 default-denied stub, scoped to the EEA/UK/CH.
 * Rendered by the root layout (beforeInteractive) only when a client id is
 * configured. It sets no cookies and loads nothing; it just tells Google
 * tags "no consent yet" in those regions until a CMP sends an update.
 * This stub is NOT a CMP: Ryan still has to enable Google's Privacy &
 * messaging message (or a certified CMP) in AdSense for EEA/UK ads to
 * serve personalized — see docs-adsense.md. Outside the listed regions no
 * default is set, so AdSense behaves normally there.
 */
export function consentDefaultScript(): string {
  const regions = ADSENSE_CONSENT_REGIONS.map((code) => `'${code}'`).join(",");
  return [
    "window.dataLayer = window.dataLayer || [];",
    "function gtag(){window.dataLayer.push(arguments);}",
    "gtag('consent', 'default', {",
    "  ad_storage: 'denied',",
    "  ad_user_data: 'denied',",
    "  ad_personalization: 'denied',",
    "  analytics_storage: 'denied',",
    "  wait_for_update: 500,",
    `  region: [${regions}]`,
    "});",
  ].join("\n");
}
// ===== end Hive ads (Build D) ==============================================
