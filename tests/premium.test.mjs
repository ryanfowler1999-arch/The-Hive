import { test } from "node:test";
import assert from "node:assert/strict";
import { makePremiumToken, verifyPremiumToken } from "../app/api/hive/premium.ts";
import { boardIndexForDate, isArchiveDate, isValidDateString, parseMode } from "../app/api/hive/modes.ts";

const secret = "test-secret";

test("premium token round-trips", () => {
  const token = makePremiumToken(secret, 1_700_000_000_000);
  assert.ok(verifyPremiumToken(secret, token));
});

test("premium token rejects tampering, wrong secret, garbage", () => {
  const token = makePremiumToken(secret, 1_700_000_000_000);
  const [payload, sig] = token.split(".");
  const forgedPayload = Buffer.from(JSON.stringify({ premium: true, iat: 1 })).toString("base64url");
  assert.ok(!verifyPremiumToken(secret, `${forgedPayload}.${sig}`));
  assert.ok(!verifyPremiumToken("other-secret", token));
  assert.ok(!verifyPremiumToken(secret, "not-a-token"));
  assert.ok(!verifyPremiumToken(secret, ""));
  assert.ok(!verifyPremiumToken(undefined, token));
  assert.ok(!verifyPremiumToken(secret, null));
  assert.ok(payload.length > 0);
});

test("archive gating: only real past dates within two years", () => {
  const today = "2026-12-28";
  assert.ok(isArchiveDate("2026-12-27", today));
  assert.ok(isArchiveDate("2025-01-15", today));
  assert.ok(!isArchiveDate("2026-12-28", today)); // today is the daily, not archive
  assert.ok(!isArchiveDate("2026-12-29", today)); // future
  assert.ok(!isArchiveDate("2020-01-01", today)); // too old
  assert.ok(!isArchiveDate("2026-02-30", today)); // not a real date
  assert.ok(!isArchiveDate("garbage", today));
  assert.ok(!isArchiveDate(undefined, today));
});

test("date validation and board selection are deterministic", () => {
  assert.ok(isValidDateString("2026-12-28"));
  assert.ok(!isValidDateString("2026-13-01"));
  assert.equal(boardIndexForDate("2026-12-28", 30), boardIndexForDate("2026-12-28", 30));
  assert.ok(boardIndexForDate("1960-01-01", 30) >= 0); // pre-epoch safe
});

test("mode parsing defaults to daily", () => {
  assert.equal(parseMode("archive"), "archive");
  assert.equal(parseMode("practice"), "practice");
  assert.equal(parseMode("daily"), "daily");
  assert.equal(parseMode(null), "daily");
  assert.equal(parseMode("hax"), "daily");
});

import { resolvePremiumEnabled } from "../app/premium-config.ts";

test("premium flag defaults off, only explicit true/1 enables", () => {
  assert.equal(resolvePremiumEnabled(undefined), false);
  assert.equal(resolvePremiumEnabled(null), false);
  assert.equal(resolvePremiumEnabled(""), false);
  assert.equal(resolvePremiumEnabled("false"), false);
  assert.equal(resolvePremiumEnabled("yes"), false);
  assert.equal(resolvePremiumEnabled("true"), true);
  assert.equal(resolvePremiumEnabled(" TRUE "), true);
  assert.equal(resolvePremiumEnabled("1"), true);
});
