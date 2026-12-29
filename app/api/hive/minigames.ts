// Pure logic for the mini-games: Reverse Hive scoring, duel tokens, Rush
// scoring. Leaf module (node:crypto only) so tests/minigames.test.mjs can
// import it directly, same pattern as premium.ts / depth.ts / modes.ts.
import { createHash, createHmac, timingSafeEqual } from "node:crypto";

/**
 * Consensus tier for a matched cluster index (responses are ranked most
 * common first): 0 = top answer, 1 = next two, 2 = any other recorded
 * answer, 3 = no match. Depth steps by tier are +3/+2/+1/0 (depth.ts).
 */
export function consensusTier(matchedIndex: number): number {
  if (matchedIndex < 0) return 3;
  if (matchedIndex === 0) return 0;
  return matchedIndex < 3 ? 1 : 2;
}

/**
 * Reverse Hive scoring — rarest recorded answer wins.
 *
 * Points are rank-based, tier is depth/UI-based, and the two deliberately
 * diverge for the top consensus answer:
 *
 *   matched cluster          points   tier (depth step)
 *   rarest (last)              50     0 (+3)
 *   next two rarest            34     1 (+2)
 *   any other recorded         18     2 (+1)
 *   top consensus answer        5     2 (+1)
 *   no match                    0     3 (+0)
 *
 * The top answer still descends (+1, like any recorded answer) but scores
 * only 5, so parroting the obvious answer is nearly worthless without
 * making a matched answer feel like a miss. Choices in the reveal use the
 * same tier mapping, so the top answer groups with the other tier-2 rows.
 */
export function reverseScore(
  matchedIndex: number,
  responseCount: number,
): { tier: number; points: number } {
  if (matchedIndex < 0 || matchedIndex >= responseCount) return { tier: 3, points: 0 };
  const fromBottom = responseCount - 1 - matchedIndex;
  if (fromBottom === 0 && matchedIndex !== 0) return { tier: 0, points: 50 };
  if (fromBottom <= 2 && matchedIndex !== 0) return { tier: 1, points: 34 };
  if (matchedIndex === 0) return { tier: 2, points: 5 };
  return { tier: 2, points: 18 };
}

export function reverseTier(matchedIndex: number, responseCount: number): number {
  return reverseScore(matchedIndex, responseCount).tier;
}

export function reversePoints(matchedIndex: number, responseCount: number): number {
  return reverseScore(matchedIndex, responseCount).points;
}

/**
 * Challenger display name: optional, at most 24 characters. Control
 * characters and angle brackets are stripped and whitespace collapsed;
 * anything empty or non-string becomes undefined (anonymous challenger).
 */
export function sanitizeName(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const cleaned = value
    .replace(/[\u0000-\u001f\u007f<>]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return undefined;
  return [...cleaned].slice(0, 24).join("").trim() || undefined;
}

/**
 * Duel token: HMAC-signed payload carrying a completed run's result.
 * The board is re-derived server-side from `date`, so the token never
 * contains prompts or answers — only the challenger's score/depth/tiers.
 * Date is a real YYYY-MM-DD (daily/archive/duel boards only; practice and
 * reverse board identities are not duelable).
 */
export type DuelPayload = {
  v: 1;
  date: string;
  score: number;
  depth: number;
  tiers: number[];
  name?: string;
};

const duelSignPrefix = "hive-duel-token-v1.";
const dateRe = /^\d{4}-\d{2}-\d{2}$/;

// Duplicated from modes.ts isValidDateString: importing it here would make
// this module non-leaf and break direct node test imports (extensionless
// specifiers). Keep the two in sync.
function isValidDateString(value: unknown): value is string {
  if (typeof value !== "string" || !dateRe.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

function signDuel(secret: string, payload: string): Buffer {
  return createHmac("sha256", secret).update(duelSignPrefix + payload).digest();
}

export function encodeDuelToken(secret: string, duel: DuelPayload): string {
  const name = sanitizeName(duel.name);
  const payload = Buffer.from(
    JSON.stringify({
      v: 1,
      date: duel.date,
      score: duel.score,
      depth: duel.depth,
      tiers: duel.tiers,
      ...(name ? { name } : {}),
    }),
  ).toString("base64url");
  return `${payload}.${signDuel(secret, payload).toString("base64url")}`;
}

export function verifyDuelToken(
  secret: string | undefined,
  token: string | undefined | null,
): DuelPayload | null {
  if (!secret || !token || token.length > 512) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const expected = signDuel(secret, payload);
  const received = Buffer.from(signature, "base64url");
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) return null;
  let saved: unknown;
  try {
    saved = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
  } catch {
    return null;
  }
  if (!saved || typeof saved !== "object") return null;
  const duel = saved as Record<string, unknown>;
  if (duel.v !== 1 || !isValidDateString(duel.date)) return null;
  if (!Number.isInteger(duel.score) || (duel.score as number) < 0 || (duel.score as number) > 350) return null;
  if (!Number.isInteger(duel.depth) || (duel.depth as number) < 0 || (duel.depth as number) > 21) return null;
  if (
    !Array.isArray(duel.tiers) ||
    duel.tiers.length !== 7 ||
    !duel.tiers.every((tier) => Number.isInteger(tier) && tier >= 0 && tier <= 3)
  ) {
    return null;
  }
  const name = sanitizeName(duel.name);
  return {
    v: 1,
    date: duel.date,
    score: duel.score as number,
    depth: duel.depth as number,
    tiers: [...(duel.tiers as number[])],
    ...(name ? { name } : {}),
  };
}

/**
 * Identity of one duel for the progress cookie: refreshing the same duel
 * link resumes, opening a different duel (different date/score/depth/tiers)
 * resets. The challenger name is excluded so a renamed re-share of the
 * same result still resumes.
 */
export function duelKey(duel: DuelPayload): string {
  return createHash("sha256")
    .update(`${duel.date}:${duel.score}:${duel.depth}:${duel.tiers.join(",")}`)
    .digest("hex")
    .slice(0, 16);
}

/**
 * Rush scoring: base points by consensus tier, scaled by a streak
 * multiplier based on the streak *before* this answer:
 * 1 + min(streakBefore, 10) * 0.1, so a 10+ streak doubles points.
 * Unmatched answers earn 0 and report multiplier 1.
 */
export const RUSH_BASE_POINTS = [50, 34, 18, 0] as const;
export const RUSH_DURATION_MS = 60_000;

export function rushMultiplier(streakBefore: number): number {
  const streak = Math.max(0, Math.min(Math.floor(streakBefore) || 0, 10));
  return Math.round((1 + streak * 0.1) * 10) / 10;
}

export function rushEarned(
  tier: number,
  streakBefore: number,
): { base: number; multiplier: number; earned: number } {
  const base = RUSH_BASE_POINTS[tier] ?? 0;
  const multiplier = base > 0 ? rushMultiplier(streakBefore) : 1;
  return { base, multiplier, earned: Math.round(base * multiplier) };
}
