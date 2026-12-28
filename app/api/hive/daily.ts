// Daily board boundary: midnight America/Chicago (DST-aware), no dependencies.
// Pure function of now-ms so boundary logic is unit-testable.

const TZ = "America/Chicago";
const dayMs = 86_400_000;

const partsFmt = new Intl.DateTimeFormat("en-US", {
  timeZone: TZ, hourCycle: "h23",
  year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", second: "2-digit",
});

function zonedParts(ts: number) {
  const p: Record<string, number> = {};
  for (const part of partsFmt.formatToParts(new Date(ts))) {
    if (part.type !== "literal") p[part.type] = Number(part.value);
  }
  return p as { year: number; month: number; day: number; hour: number; minute: number; second: number };
}

// Offset (zoned wall clock minus UTC) in ms at instant ts.
function offsetMs(ts: number): number {
  const p = zonedParts(ts);
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return asUtc - Math.floor(ts / 1000) * 1000;
}

// Epoch ms of midnight CT on the given CT calendar date.
function ctMidnight(year: number, month: number, day: number): number {
  const guess = Date.UTC(year, month - 1, day);
  let result = guess - offsetMs(guess);
  // Re-check offset at the result; differs only across a DST transition.
  const adjusted = guess - offsetMs(result);
  if (adjusted !== result) result = adjusted;
  return result;
}

export function ctDay(nowMs: number): { date: string; dayIndex: number; resetsAt: number } {
  const p = zonedParts(nowMs);
  const date = `${p.year}-${String(p.month).padStart(2, "0")}-${String(p.day).padStart(2, "0")}`;
  // Deterministic board selection: whole days from epoch to this CT calendar date.
  const dayIndex = Math.floor(Date.UTC(p.year, p.month - 1, p.day) / dayMs);
  const next = new Date(Date.UTC(p.year, p.month - 1, p.day) + dayMs);
  const resetsAt = ctMidnight(next.getUTCFullYear(), next.getUTCMonth() + 1, next.getUTCDate());
  return { date, dayIndex, resetsAt };
}
