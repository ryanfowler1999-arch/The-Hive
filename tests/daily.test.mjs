import { test } from "node:test";
import assert from "node:assert/strict";
import { ctDay } from "../app/api/hive/daily.ts";

const utc = (s) => Date.parse(s);

test("winter (CST, UTC-6): boundary at 06:00 UTC", () => {
  assert.equal(ctDay(utc("2026-12-28T05:59:59Z")).date, "2026-12-27");
  assert.equal(ctDay(utc("2026-12-28T06:00:00Z")).date, "2026-12-28");
  assert.equal(ctDay(utc("2026-12-28T12:00:00Z")).resetsAt, utc("2026-12-29T06:00:00Z"));
});

test("summer (CDT, UTC-5): boundary at 05:00 UTC", () => {
  assert.equal(ctDay(utc("2027-07-15T04:59:59Z")).date, "2027-07-14");
  assert.equal(ctDay(utc("2027-07-15T05:00:00Z")).date, "2027-07-15");
  assert.equal(ctDay(utc("2027-07-15T12:00:00Z")).resetsAt, utc("2027-07-16T05:00:00Z"));
});

test("spring forward 2027-03-14: 23-hour CT day", () => {
  // Midnight Mar 14 CT = 06:00 UTC (still CST); midnight Mar 15 CT = 05:00 UTC (CDT).
  const mar14 = ctDay(utc("2027-03-14T12:00:00Z"));
  assert.equal(mar14.date, "2027-03-14");
  assert.equal(mar14.resetsAt, utc("2027-03-15T05:00:00Z"));
  assert.equal(mar14.resetsAt - utc("2027-03-14T06:00:00Z"), 23 * 3_600_000);
  assert.equal(ctDay(utc("2027-03-14T05:59:59Z")).date, "2027-03-13");
  assert.equal(ctDay(utc("2027-03-15T04:59:59Z")).date, "2027-03-14");
  assert.equal(ctDay(utc("2027-03-15T05:00:00Z")).date, "2027-03-15");
});

test("fall back 2027-11-07: 25-hour CT day", () => {
  // Midnight Nov 7 CT = 05:00 UTC (still CDT); midnight Nov 8 CT = 06:00 UTC (CST).
  const nov7 = ctDay(utc("2027-11-07T12:00:00Z"));
  assert.equal(nov7.date, "2027-11-07");
  assert.equal(nov7.resetsAt, utc("2027-11-08T06:00:00Z"));
  assert.equal(nov7.resetsAt - utc("2027-11-07T05:00:00Z"), 25 * 3_600_000);
  assert.equal(ctDay(utc("2027-11-07T04:59:59Z")).date, "2027-11-06");
  assert.equal(ctDay(utc("2027-11-08T05:59:59Z")).date, "2027-11-07");
  assert.equal(ctDay(utc("2027-11-08T06:00:00Z")).date, "2027-11-08");
});

test("dayIndex increments by 1 per CT day, incl. across DST", () => {
  const a = ctDay(utc("2027-03-13T18:00:00Z")).dayIndex;
  const b = ctDay(utc("2027-03-14T18:00:00Z")).dayIndex;
  const c = ctDay(utc("2027-03-15T18:00:00Z")).dayIndex;
  assert.equal(b - a, 1);
  assert.equal(c - b, 1);
});

test("resetsAt is always the next CT midnight after now", () => {
  for (const s of ["2026-12-28T00:00:00Z", "2027-03-14T08:30:00Z", "2027-11-07T07:30:00Z", "2027-07-04T23:59:00Z"]) {
    const { resetsAt } = ctDay(utc(s));
    assert.ok(resetsAt > utc(s), s);
    assert.equal(ctDay(resetsAt).date > ctDay(utc(s)).date, true);
    assert.equal(ctDay(resetsAt - 1).date, ctDay(utc(s)).date);
  }
});
