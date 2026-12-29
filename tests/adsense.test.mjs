import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ADSENSE_CONSENT_REGIONS,
  adsTxtLine,
  adsenseScriptSrc,
  consentDefaultScript,
  parseAdsenseClientId,
  parseAdsenseSlotId,
  resolveAdsenseClientId,
  DEFAULT_ADSENSE_CLIENT_ID,
  publisherIdFromClientId,
} from "../app/ads-config.ts";

// Dummy ids only — never a real publisher id in tests.
const CLIENT = "ca-pub-1234567890123456";

test("client id parsing accepts ca-pub-<digits>, rejects everything else", () => {
  assert.equal(parseAdsenseClientId(CLIENT), CLIENT);
  assert.equal(parseAdsenseClientId(`  ${CLIENT}  `), CLIENT); // env paste whitespace
  assert.equal(parseAdsenseClientId(undefined), null);
  assert.equal(parseAdsenseClientId(null), null);
  assert.equal(parseAdsenseClientId(""), null);
  assert.equal(parseAdsenseClientId("pub-1234567890123456"), null); // missing ca-
  assert.equal(parseAdsenseClientId("ca-pub-XXXX"), null); // placeholder
  assert.equal(parseAdsenseClientId("ca-pub-123"), null); // too short
  assert.equal(parseAdsenseClientId("ca-pub-1234567890123456-extra"), null);
});

test("slot id parsing accepts numeric ids only, per slot", () => {
  assert.equal(parseAdsenseSlotId("1234567890"), "1234567890");
  assert.equal(parseAdsenseSlotId(" 1234567890 "), "1234567890");
  assert.equal(parseAdsenseSlotId(undefined), null);
  assert.equal(parseAdsenseSlotId(""), null);
  assert.equal(parseAdsenseSlotId("ca-pub-1234567890123456"), null);
  assert.equal(parseAdsenseSlotId("slot-1"), null);
});

test("ads.txt line derives the pub- id from the client id", () => {
  assert.equal(publisherIdFromClientId(CLIENT), "pub-1234567890123456");
  assert.equal(
    adsTxtLine(CLIENT),
    "google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0",
  );
});

test("consent stub defaults denied for EEA/UK/CH only", () => {
  const script = consentDefaultScript();
  for (const key of ["ad_storage", "ad_user_data", "ad_personalization", "analytics_storage"]) {
    assert.ok(script.includes(`${key}: 'denied'`), key);
  }
  assert.ok(script.includes("wait_for_update: 500"));
  assert.ok(ADSENSE_CONSENT_REGIONS.includes("DE"));
  assert.ok(ADSENSE_CONSENT_REGIONS.includes("GB"));
  assert.ok(ADSENSE_CONSENT_REGIONS.includes("CH"));
  assert.ok(!ADSENSE_CONSENT_REGIONS.includes("US"));
  assert.ok(script.includes("'GB'"));
  assert.ok(!script.includes("'US'"));
});

test("resolve falls back to Ryan's default publisher id", () => {
  assert.equal(resolveAdsenseClientId(undefined), DEFAULT_ADSENSE_CLIENT_ID);
  assert.equal(resolveAdsenseClientId("garbage"), DEFAULT_ADSENSE_CLIENT_ID);
  assert.equal(resolveAdsenseClientId(CLIENT), CLIENT); // env overrides
  assert.match(DEFAULT_ADSENSE_CLIENT_ID, /^ca-pub-\d{16}$/);
});

test("loader script src carries the client id for code-snippet verification", () => {
  assert.equal(
    adsenseScriptSrc(CLIENT),
    `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${CLIENT}`,
  );
});
