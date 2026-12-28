// Premium entitlement: HMAC-signed cookie, same pattern as daily progress.
// No accounts: paying sets a long-lived signed cookie on that browser.
// Pure functions take the secret explicitly so they are unit-testable.
import { createHmac, timingSafeEqual } from "node:crypto";

export const premiumCookieName = "hive-premium-v1";
// ~10 years: a one-time $5 purchase should effectively be permanent per browser.
export const premiumCookieMaxAgeSeconds = 10 * 365 * 24 * 60 * 60;

function sign(secret: string, value: string) {
  return createHmac("sha256", secret).update(value).digest();
}

export function makePremiumToken(secret: string, issuedAtMs: number): string {
  const payload = Buffer.from(JSON.stringify({ premium: true, iat: issuedAtMs })).toString("base64url");
  return `${payload}.${sign(secret, payload).toString("base64url")}`;
}

export function verifyPremiumToken(secret: string | undefined, token: string | undefined | null): boolean {
  if (!secret || !token) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  const expected = sign(secret, payload);
  const received = Buffer.from(signature, "base64url");
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) return false;
  try {
    const saved = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return saved.premium === true && typeof saved.iat === "number";
  } catch {
    return false;
  }
}
