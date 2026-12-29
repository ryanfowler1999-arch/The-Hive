// Board selection for daily / archive / practice / reverse / duel modes.
// Pure + unit-testable. Reverse is an unlimited random board and duel
// replays the board for a signed token's date; both are free (no premium).

const dayMs = 86_400_000;
const dateRe = /^\d{4}-\d{2}-\d{2}$/;

export function isValidDateString(value: unknown): value is string {
  if (typeof value !== "string" || !dateRe.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

// Whole days from epoch to a YYYY-MM-DD calendar date (matches daily.ts dayIndex).
export function dayIndexForDate(date: string): number {
  const [y, m, d] = date.split("-").map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / dayMs);
}

// Deterministic shuffled rotation: each block of `boardCount` consecutive
// days is a seeded permutation, so every board appears exactly once per
// cycle and consecutive days never repeat. The first three boards of a
// cycle also avoid the previous cycle's last three, so a board cannot
// reappear within a few days across a cycle boundary. (The old plain
// `dayIndex % boardCount` rotation walked the boards in fixed order.)
function hash32(x: number): number {
  x >>>= 0;
  x ^= x >>> 16;
  x = Math.imul(x, 0x7feb352d);
  x ^= x >>> 15;
  x = Math.imul(x, 0x846ca68b);
  x ^= x >>> 16;
  return x >>> 0;
}

function rawPermutation(cycle: number, attempt: number, boardCount: number): number[] {
  const order = Array.from({ length: boardCount }, (_, i) => i);
  let state = hash32(
    Math.imul(cycle, 0x9e3779b1) ^ Math.imul(attempt, 0x85ebca6b) ^ 0x27d4eb2f,
  );
  const random = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
  };
  for (let i = boardCount - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j]!, order[i]!];
  }
  return order;
}

// Permutations are built forward from cycle 0 (each depends on the
// previous cycle's tail) and memoized; ~700 cycles to reach the present
// day, each a 30-element shuffle, so this is sub-millisecond after warm-up.
const permutationCache = new Map<string, number[]>();

function cyclePermutation(cycle: number, boardCount: number): number[] {
  const key = `${boardCount}:${cycle}`;
  const cached = permutationCache.get(key);
  if (cached) return cached;
  let previous: number[] | null = null;
  let current: number[] = rawPermutation(cycle, 0, boardCount);
  for (let c = 0; c <= cycle; c++) {
    const cKey = `${boardCount}:${c}`;
    const hit = permutationCache.get(cKey);
    if (hit) {
      previous = hit;
      current = hit;
      continue;
    }
    const tail = new Set(previous?.slice(-3) ?? []);
    for (let attempt = 0; attempt < 1000; attempt++) {
      current = rawPermutation(c, attempt, boardCount);
      if (!current.slice(0, 3).some((board) => tail.has(board))) break;
    }
    permutationCache.set(cKey, current);
    previous = current;
  }
  return current;
}

export function boardIndexForDate(date: string, boardCount: number): number {
  if (boardCount <= 1) return 0;
  const dayIndex = dayIndexForDate(date);
  const cycle = Math.floor(dayIndex / boardCount);
  const offset = dayIndex - cycle * boardCount;
  // Pre-epoch dates are never served; fall back to the raw permutation.
  const order = cycle >= 0
    ? cyclePermutation(cycle, boardCount)
    : rawPermutation(cycle, 0, boardCount);
  return order[offset]!;
}

// Archive = a real past date (not today, not future), within the last ~2 years.
export function isArchiveDate(date: unknown, todayCt: string): date is string {
  if (!isValidDateString(date)) return false;
  const diff = dayIndexForDate(todayCt) - dayIndexForDate(date);
  return diff >= 1 && diff <= 730;
}

export type Mode = "daily" | "archive" | "practice" | "reverse" | "duel";
export function parseMode(value: unknown): Mode {
  return value === "archive" || value === "practice" || value === "reverse" || value === "duel"
    ? value
    : "daily";
}
