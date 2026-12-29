import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import {
  consensusTier,
  duelKey,
  encodeDuelToken,
  reversePoints,
  reverseScore,
  reverseTier,
  rushEarned,
  rushMultiplier,
  sanitizeName,
  verifyDuelToken,
} from "../app/api/hive/minigames.ts";
import { parseMode } from "../app/api/hive/modes.ts";
import { depthStepForTier } from "../app/api/hive/depth.ts";

const secret = "test-secret";

// --- Reverse Hive -------------------------------------------------------

test("reverse: rarest wins, top consensus is nearly worthless", () => {
  // 7 clusters ranked most-common first: index 0 is the top answer,
  // index 6 the rarest recorded answer.
  assert.deepEqual(reverseScore(6, 7), { tier: 0, points: 50 }); // rarest
  assert.deepEqual(reverseScore(5, 7), { tier: 1, points: 34 }); // next two
  assert.deepEqual(reverseScore(4, 7), { tier: 1, points: 34 });
  assert.deepEqual(reverseScore(3, 7), { tier: 2, points: 18 }); // middle
  assert.deepEqual(reverseScore(1, 7), { tier: 2, points: 18 });
  // Top answer: tier 2 (still descends +1) but only 5 points.
  assert.deepEqual(reverseScore(0, 7), { tier: 2, points: 5 });
  assert.deepEqual(reverseScore(-1, 7), { tier: 3, points: 0 }); // no match
});

test("reverse: mapping holds for other cluster counts", () => {
  for (const n of [5, 6, 8]) {
    assert.deepEqual(reverseScore(n - 1, n), { tier: 0, points: 50 });
    assert.deepEqual(reverseScore(n - 2, n), { tier: 1, points: 34 });
    assert.deepEqual(reverseScore(n - 3, n), { tier: 1, points: 34 });
    assert.deepEqual(reverseScore(0, n), { tier: 2, points: 5 });
    assert.equal(reverseTier(-1, n), 3);
    assert.equal(reversePoints(-1, n), 0);
  }
  // Points strictly decrease as answers get more common; depth never does.
  const points = [6, 5, 4, 3, 2, 1, 0].map((i) => reversePoints(i, 7));
  assert.ok(points.every((p, i) => i === 0 || p <= points[i - 1]));
  assert.equal(depthStepForTier(reverseTier(6, 7)), 3);
  assert.equal(depthStepForTier(reverseTier(0, 7)), 1);
  assert.equal(depthStepForTier(reverseTier(-1, 7)), 0);
});

test("consensus tier: top / next two / rest / miss", () => {
  assert.equal(consensusTier(0), 0);
  assert.equal(consensusTier(1), 1);
  assert.equal(consensusTier(2), 1);
  assert.equal(consensusTier(3), 2);
  assert.equal(consensusTier(7), 2);
  assert.equal(consensusTier(-1), 3);
});

// --- Duel tokens --------------------------------------------------------

const duel = { v: 1, date: "2026-12-28", score: 214, depth: 14, tiers: [0, 1, 0, 2, 3, 1, 0] };

test("duel token round-trips, with and without a name", () => {
  assert.deepEqual(verifyDuelToken(secret, encodeDuelToken(secret, duel)), duel);
  const named = { ...duel, name: "Ryan" };
  assert.deepEqual(verifyDuelToken(secret, encodeDuelToken(secret, named)), named);
});

test("duel token rejects tampering, wrong secret, garbage", () => {
  const token = encodeDuelToken(secret, duel);
  const [payload, sig] = token.split(".");
  const forged = Buffer.from(JSON.stringify({ ...duel, score: 350 })).toString("base64url");
  assert.equal(verifyDuelToken(secret, `${forged}.${sig}`), null);
  assert.equal(verifyDuelToken("other-secret", token), null);
  assert.equal(verifyDuelToken(secret, "not-a-token"), null);
  assert.equal(verifyDuelToken(secret, ""), null);
  assert.equal(verifyDuelToken(undefined, token), null);
  assert.equal(verifyDuelToken(secret, null), null);
  assert.ok(payload.length > 0);
});

test("duel token rejects out-of-range payloads even when signed", () => {
  // encodeDuelToken always stamps v:1, so craft a signed v:2 by hand.
  const v2 = Buffer.from(JSON.stringify({ ...duel, v: 2 })).toString("base64url");
  const v2Sig = createHmac("sha256", secret).update(`hive-duel-token-v1.${v2}`).digest("base64url");
  assert.equal(verifyDuelToken(secret, `${v2}.${v2Sig}`), null);
  const bad = [
    { ...duel, date: "practice-3" },
    { ...duel, date: "2026-02-30" },
    { ...duel, score: 351 },
    { ...duel, score: -1 },
    { ...duel, score: 12.5 },
    { ...duel, depth: 22 },
    { ...duel, tiers: [0, 1, 2] },
    { ...duel, tiers: [0, 1, 2, 3, 0, 1, 4] },
  ];
  for (const payload of bad) {
    assert.equal(verifyDuelToken(secret, encodeDuelToken(secret, payload)), null, JSON.stringify(payload));
  }
});

test("duel key: same result resumes, different duel resets, name ignored", () => {
  assert.equal(duelKey(duel), duelKey({ ...duel, name: "Someone Else" }));
  assert.notEqual(duelKey(duel), duelKey({ ...duel, score: duel.score + 1 }));
  assert.notEqual(duelKey(duel), duelKey({ ...duel, date: "2026-12-27" }));
  assert.notEqual(duelKey(duel), duelKey({ ...duel, tiers: [3, 3, 3, 3, 3, 3, 3] }));
});

test("sanitizeName: trims, collapses, caps at 24, drops junk", () => {
  assert.equal(sanitizeName("  Ryan   Fowler "), "Ryan Fowler");
  assert.equal(sanitizeName("x".repeat(40)).length, 24);
  assert.equal(sanitizeName("<b>Ryan</b>"), "b Ryan /b");
  assert.equal(sanitizeName("a\u0000b\tc"), "a b c");
  assert.equal(sanitizeName(""), undefined);
  assert.equal(sanitizeName("   "), undefined);
  assert.equal(sanitizeName(undefined), undefined);
  assert.equal(sanitizeName(42), undefined);
});

// --- Rush ---------------------------------------------------------------

test("rush multiplier: 1 + min(streak, 10) * 0.1", () => {
  assert.equal(rushMultiplier(0), 1);
  assert.equal(rushMultiplier(1), 1.1);
  assert.equal(rushMultiplier(5), 1.5);
  assert.equal(rushMultiplier(10), 2);
  assert.equal(rushMultiplier(99), 2); // capped
  assert.equal(rushMultiplier(-3), 1);
});

test("rush earned: base by tier, scaled, rounded; miss earns 0", () => {
  assert.deepEqual(rushEarned(0, 0), { base: 50, multiplier: 1, earned: 50 });
  assert.deepEqual(rushEarned(0, 10), { base: 50, multiplier: 2, earned: 100 });
  assert.deepEqual(rushEarned(1, 5), { base: 34, multiplier: 1.5, earned: 51 });
  assert.deepEqual(rushEarned(2, 1), { base: 18, multiplier: 1.1, earned: 20 }); // 19.8 rounds up
  assert.deepEqual(rushEarned(3, 10), { base: 0, multiplier: 1, earned: 0 });
});

test("mode parsing knows reverse and duel, still defaults to daily", () => {
  assert.equal(parseMode("reverse"), "reverse");
  assert.equal(parseMode("duel"), "duel");
  assert.equal(parseMode("hax"), "daily");
});
