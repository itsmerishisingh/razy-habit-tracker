import { test } from "node:test";
import assert from "node:assert/strict";
import {
  addDays, bestStreak, completionRate, createHabit,
  currentStreak, lastDays, toKey, toggleDay, totalDone,
} from "../src/habits.js";

test("date keys and day arithmetic across month ends", () => {
  assert.equal(toKey(new Date(2026, 11, 24)), "2026-12-24");
  assert.equal(addDays("2026-12-31", 1), "2027-01-01");
  assert.equal(addDays("2026-03-01", -1), "2026-02-28");
  assert.deepEqual(lastDays("2026-12-24", 3), ["2026-12-22", "2026-12-23", "2026-12-24"]);
});

test("createHabit trims, caps length and rejects empty names", () => {
  const h = createHabit("  Read 10 pages  ", "2026-12-24", "a1");
  assert.equal(h.name, "Read 10 pages");
  assert.deepEqual(h.done, {});
  assert.throws(() => createHabit("   ", "2026-12-24"));
});

test("toggleDay flips a day without mutating the original", () => {
  const h = createHabit("Gym", "2026-12-20", "a1");
  const on = toggleDay(h, "2026-12-24");
  assert.equal(on.done["2026-12-24"], true);
  assert.equal(h.done["2026-12-24"], undefined);
  assert.equal(toggleDay(on, "2026-12-24").done["2026-12-24"], undefined);
});

test("currentStreak counts today, or up to yesterday if today is pending", () => {
  let h = createHabit("Study", "2026-12-01", "a1");
  for (const d of ["2026-12-22", "2026-12-23", "2026-12-24"]) h = toggleDay(h, d);
  assert.equal(currentStreak(h, "2026-12-24"), 3);
  assert.equal(currentStreak(h, "2026-12-25"), 3); // today pending, streak alive
  assert.equal(currentStreak(h, "2026-12-26"), 0); // a full day missed
});

test("bestStreak finds the longest run; totalDone counts all", () => {
  let h = createHabit("Code", "2026-12-01", "a1");
  for (const d of ["2026-12-02", "2026-12-03", "2026-12-05", "2026-12-06", "2026-12-07"]) {
    h = toggleDay(h, d);
  }
  assert.equal(bestStreak(h), 3);
  assert.equal(totalDone(h), 5);
  assert.equal(bestStreak(createHabit("New", "2026-12-24", "a2")), 0);
});

test("completionRate uses days since creation inside the window", () => {
  let h = createHabit("Walk", "2026-12-20", "a1");
  h = toggleDay(h, "2026-12-20");
  h = toggleDay(h, "2026-12-22");
  // 2026-12-20..24 = 5 days, 2 done = 40%
  assert.equal(completionRate(h, "2026-12-24", 30), 40);
});
