import { test } from "node:test";
import assert from "node:assert/strict";
import { normalize, matches } from "../app/api/hive/matching.ts";

test("plurals singularize", () => {
  assert.equal(normalize("light bulbs"), normalize("light bulb"));
  assert.equal(normalize("berries"), "berry");
  assert.equal(normalize("glasses"), "glass");
  assert.equal(normalize("glass"), "glass");
  assert.equal(normalize("children"), "child");
});
test("verb forms", () => {
  assert.equal(normalize("showering"), "shower");
  assert.equal(normalize("making"), "make");
});
test("exact and alias match", () => {
  assert.ok(matches("light bulbs|bulb", "light bulb", false));
  assert.ok(matches("swimsuit|bathing suit", "Bathing Suit", false));
  assert.ok(matches("cheese", "cheeze", false)); // typo tolerance 5+ chars
  assert.ok(!matches("car", "cat", false)); // short words: no typo tolerance
});
test("partial containment both directions + compounds", () => {
  assert.ok(matches("oats", "oatmeal", true));
  assert.ok(matches("french fries", "fries", true));
  assert.ok(matches("fries", "french fries", true));
  assert.ok(!matches("car", "carpet", true));
});
test("ambiguity guard pattern: caller requires unique partial", () => {
  const groups = ["ice cream", "ice tea"];
  const partial = groups.flatMap((g, i) => matches(g, "ice", true) ? [i] : []);
  assert.equal(partial.length, 2); // route.ts treats !=1 as no match
});
