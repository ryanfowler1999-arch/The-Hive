/**
 * Depth movement — how far down the hive a run travels.
 *
 * Every matched answer moves the background down a little, the best answer
 * moves it a lot, and a completely wrong answer does not move it at all.
 * There is no backwards step, ever: steps are +3 / +2 / +1 / 0 and depth is
 * the plain sum of the steps earned so far, so depth is monotonic
 * non-decreasing across a run (no clamping needed — it can never go below
 * where it started, let alone below zero).
 *
 * Tiers match the server's verdict tiers: 0 = top answer ("Hive-Minded"),
 * 1 = next answers ("Common Thought"), 2 = remaining recorded answers
 * ("In the Same Field"), 3 = no match / timeout ("Wrong Hive").
 */
export const DEPTH_STEPS = [3, 2, 1, 0] as const;

/** Seven questions, all Hive-Minded: 7 * 3. */
export const MAX_DEPTH = 21;

/**
 * Depth needed to enter the Queen's Chamber.
 *
 * Calibration: the harder boards put the top answer at ~28% mean share, so
 * even a strong player rarely sweeps the top answer. A modelled strong run
 * — 3 Hive-Minded, 2 Common Thought, 1 Same Field, 1 Wrong Hive — lands at
 * 3*3 + 2*2 + 1 = 14, just short; a very strong run (4 top, 2 common,
 * 1 same-field) lands at 17. 15 sits between the two: challenging, but
 * reachable without near-perfection, e.g. 3 top + 3 common (with one miss)
 * = 15, or 4 top + 1 common + 1 same-field (with one miss) = 15.
 */
export const QUEEN_DEPTH = 15;

/** Depth earned by one verdict tier. Unknown tiers earn 0 — never negative. */
export function depthStepForTier(tier: number): number {
  return DEPTH_STEPS[tier] ?? 0;
}

/** Total depth for a run's tiers so far: a plain, monotonic sum. */
export function depthForTiers(tiers: readonly number[]): number {
  return tiers.reduce((sum, tier) => sum + depthStepForTier(tier), 0);
}

export function reachedQueen(depth: number): boolean {
  return depth >= QUEEN_DEPTH;
}

/** Display label for one verdict's depth step, e.g. "+3 depth". */
export function depthStepLabel(step: number): string {
  return step > 0 ? `+${step} depth` : "+0 depth — no descent";
}

/**
 * Location label for the HUD. Zone thresholds are the old queen-at-17 zones
 * (2 / 5 / 8 / 11 / 14 / 17) scaled by 15/17 and rounded, so the named
 * places still spread evenly over the run to the queen at QUEEN_DEPTH.
 */
export function locationForDepth(depth: number): string {
  if (depth >= QUEEN_DEPTH) return "Queen’s chamber";
  if (depth >= 12) return "Royal jelly";
  if (depth >= 10) return "Brood chambers";
  if (depth >= 7) return "Honey stores";
  if (depth >= 4) return "Outer comb";
  if (depth >= 2) return "Hive entrance";
  return "The meadow";
}
