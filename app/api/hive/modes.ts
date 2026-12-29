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

export function boardIndexForDate(date: string, boardCount: number): number {
  const idx = dayIndexForDate(date) % boardCount;
  return idx < 0 ? idx + boardCount : idx;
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
