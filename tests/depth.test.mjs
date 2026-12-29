import { test } from "node:test";
import assert from "node:assert/strict";
import {
  DEPTH_STEPS,
  MAX_DEPTH,
  QUEEN_DEPTH,
  depthForTiers,
  depthStepForTier,
  depthStepLabel,
  locationForDepth,
  reachedQueen,
} from "../app/api/hive/depth.ts";

// Tiers: 0 Hive-Minded (top), 1 Common Thought, 2 Same Field, 3 Wrong Hive.

test("steps are +3 / +2 / +1 / 0 — never negative", () => {
  assert.deepEqual([...DEPTH_STEPS], [3, 2, 1, 0]);
  assert.ok(DEPTH_STEPS.every((step) => step >= 0));
  assert.equal(depthStepForTier(3), 0); // wrong answer: no movement
  assert.equal(depthStepForTier(99), 0); // unknown tier: still never backwards
  assert.equal(depthStepForTier(-1), 0);
});

test("depth is the plain sum of steps", () => {
  assert.equal(depthForTiers([]), 0);
  assert.equal(depthForTiers([3, 3, 3, 3, 3, 3, 3]), 0); // all wrong: never moves
  assert.equal(depthForTiers([0, 0, 0, 0, 0, 0, 0]), MAX_DEPTH);
  assert.equal(MAX_DEPTH, 21);
  assert.equal(depthForTiers([0, 1, 2, 3]), 6);
});

test("no run ever goes backwards (exhaustive over all 4^7 tier sequences)", () => {
  const tiers = [];
  const walk = () => {
    if (tiers.length === 7) {
      let previous = 0;
      for (let i = 1; i <= tiers.length; i++) {
        const depth = depthForTiers(tiers.slice(0, i));
        assert.ok(depth >= previous, `${tiers} went backwards at ${i}`);
        previous = depth;
      }
      assert.ok(previous <= MAX_DEPTH);
      return;
    }
    for (let tier = 0; tier <= 3; tier++) {
      tiers.push(tier);
      walk();
      tiers.pop();
    }
  };
  walk();
});

test("queen threshold is 15, calibrated between strong and very strong runs", () => {
  assert.equal(QUEEN_DEPTH, 15);
  // Modelled strong run: 3 top, 2 common, 1 same-field, 1 wrong = 14, short.
  assert.equal(depthForTiers([0, 0, 0, 1, 1, 2, 3]), 14);
  assert.ok(!reachedQueen(14));
  // Achievable without near-perfection, even with a miss:
  assert.equal(depthForTiers([0, 0, 0, 1, 1, 1, 3]), 15); // 3 top + 3 common
  assert.equal(depthForTiers([0, 0, 0, 0, 1, 2, 3]), 15); // 4 top + 1 common + 1 same
  assert.ok(reachedQueen(15));
  // Very strong run: 4 top, 2 common, 1 same-field = 17, comfortably in.
  assert.equal(depthForTiers([0, 0, 0, 0, 1, 1, 2]), 17);
  assert.ok(reachedQueen(17));
  assert.ok(!reachedQueen(0));
});

test("depth step display: +3/+2/+1, and +0 with no-descent copy for wrong", () => {
  assert.equal(depthStepLabel(3), "+3 depth");
  assert.equal(depthStepLabel(2), "+2 depth");
  assert.equal(depthStepLabel(1), "+1 depth");
  assert.equal(depthStepLabel(0), "+0 depth — no descent");
});

test("location zones spread proportionally to the queen at 15", () => {
  assert.equal(locationForDepth(0), "The meadow");
  assert.equal(locationForDepth(1), "The meadow");
  assert.equal(locationForDepth(2), "Hive entrance");
  assert.equal(locationForDepth(4), "Outer comb");
  assert.equal(locationForDepth(7), "Honey stores");
  assert.equal(locationForDepth(10), "Brood chambers");
  assert.equal(locationForDepth(12), "Royal jelly");
  assert.equal(locationForDepth(14), "Royal jelly");
  assert.equal(locationForDepth(QUEEN_DEPTH), "Queen’s chamber");
  assert.equal(locationForDepth(MAX_DEPTH), "Queen’s chamber");
});
