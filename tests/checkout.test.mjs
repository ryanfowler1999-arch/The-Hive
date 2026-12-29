import { test } from "node:test";
import assert from "node:assert/strict";
import { stripeKey, stripeErrorFields } from "../app/api/checkout/stripe.ts";

test("stripeKey trims whitespace and treats blank as unset", () => {
  process.env.STRIPE_SECRET_KEY = "  sk_live_example\n";
  assert.equal(stripeKey(), "sk_live_example");
  process.env.STRIPE_SECRET_KEY = "   ";
  assert.equal(stripeKey(), undefined);
  delete process.env.STRIPE_SECRET_KEY;
  assert.equal(stripeKey(), undefined);
});

test("stripeErrorFields extracts only type and code", () => {
  assert.deepEqual(
    stripeErrorFields({ error: { type: "invalid_request_error", code: "api_key_invalid", message: "secret" } }),
    { type: "invalid_request_error", code: "api_key_invalid" },
  );
  assert.deepEqual(stripeErrorFields(null), { type: null, code: null });
  assert.deepEqual(stripeErrorFields({}), { type: null, code: null });
  assert.deepEqual(stripeErrorFields({ error: { type: 42 } }), { type: null, code: null });
});
