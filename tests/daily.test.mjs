import { test } from "node:test";
import assert from "node:assert/strict";
import { ctDay } from "../app/api/hive/daily.ts";
import { boardIndexForDate, dailyBoardIndexForDate, dayIndexForDate } from "../app/api/hive/modes.ts";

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

const BOARD_COUNT = 30;
const dateForDayIndex = (dayIndex) =>
  new Date(dayIndex * 86_400_000).toISOString().slice(0, 10);

test("Dec 28 and Dec 29, 2026 get different boards (reported repeat)", () => {
  const dec28 = boardIndexForDate("2026-12-28", BOARD_COUNT);
  const dec29 = boardIndexForDate("2026-12-29", BOARD_COUNT);
  assert.notEqual(dec28, dec29);
  // Neither is the old fixed-order board for that date (25 / 26), so the
  // shuffle visibly changes today's questions.
  assert.notEqual(dec29, 26);
  assert.equal(boardIndexForDate("2026-12-29", BOARD_COUNT), dec29);
});

test("every board appears exactly once per 30-day cycle", () => {
  for (const startDate of ["2026-12-01", "2027-03-01", "2027-11-01"]) {
    const start = dayIndexForDate(startDate);
    const cycleStart = Math.floor(start / BOARD_COUNT) * BOARD_COUNT;
    const boards = Array.from({ length: BOARD_COUNT }, (_, i) =>
      boardIndexForDate(dateForDayIndex(cycleStart + i), BOARD_COUNT));
    assert.equal(new Set(boards).size, BOARD_COUNT, startDate);
  }
});

test("consecutive days never repeat, incl. cycle and DST boundaries", () => {
  // Two years of days covers many cycle boundaries and both DST shifts;
  // board selection is a pure function of the CT calendar date.
  const start = dayIndexForDate("2026-12-28");
  let previous = boardIndexForDate(dateForDayIndex(start), BOARD_COUNT);
  for (let i = 1; i <= 730; i++) {
    const board = boardIndexForDate(dateForDayIndex(start + i), BOARD_COUNT);
    assert.notEqual(board, previous, dateForDayIndex(start + i));
    previous = board;
  }
  for (const [a, b] of [["2027-03-13", "2027-03-14"], ["2027-03-14", "2027-03-15"],
                        ["2027-11-06", "2027-11-07"], ["2027-11-07", "2027-11-08"]]) {
    assert.notEqual(
      boardIndexForDate(a, BOARD_COUNT), boardIndexForDate(b, BOARD_COUNT), `${a} vs ${b}`);
  }
});

// --- Dec 31, 2026 expansion: 30 -> 100 boards, today changes too ---
test("pre-expansion dates keep the legacy 30-board mapping", () => {
  for (const date of ["2026-12-28", "2026-12-29", "2026-12-30", "2026-06-15", "2025-12-31"]) {
    assert.equal(dailyBoardIndexForDate(date, 100), boardIndexForDate(date, 30), date);
    assert.ok(dailyBoardIndexForDate(date, 100) < 30, date);
  }
});

test("Dec 31, 2026 is a brand-new board, not the legacy repeat", () => {
  const dec31 = dailyBoardIndexForDate("2026-12-31", 100);
  assert.ok(dec31 >= 30, `Dec 31 board ${dec31} should be an expansion board`);
  assert.notEqual(dec31, boardIndexForDate("2026-12-31", 30)); // legacy was 26
  assert.notEqual(dec31, dailyBoardIndexForDate("2026-12-30", 100));
  assert.notEqual(dec31, dailyBoardIndexForDate("2027-01-01", 100));
});

test("first 70 expansion days are all new boards, legacy returns after", () => {
  const start = dayIndexForDate("2026-12-31");
  const firstCycle = Array.from({ length: 100 }, (_, i) =>
    dailyBoardIndexForDate(dateForDayIndex(start + i), 100));
  assert.equal(new Set(firstCycle).size, 100);
  assert.ok(firstCycle.slice(0, 70).every((b) => b >= 30));
  assert.ok(firstCycle.slice(70).every((b) => b < 30));
});

test("no board repeats within any 100-day expansion cycle", () => {
  const start = dayIndexForDate("2026-12-31");
  for (const cycle of [0, 1, 2, 5]) {
    const boards = Array.from({ length: 100 }, (_, i) =>
      dailyBoardIndexForDate(dateForDayIndex(start + cycle * 100 + i), 100));
    assert.equal(new Set(boards).size, 100, `cycle ${cycle}`);
  }
  // Consecutive days never repeat across cycle boundaries either.
  let previous = dailyBoardIndexForDate("2026-12-31", 100);
  for (let i = 1; i <= 400; i++) {
    const board = dailyBoardIndexForDate(dateForDayIndex(start + i), 100);
    assert.notEqual(board, previous, dateForDayIndex(start + i));
    previous = board;
  }
});
