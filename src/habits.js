// Pure habit logic. No DOM, no dependencies.
// A habit: { id, name, createdAt: "YYYY-MM-DD", done: { "YYYY-MM-DD": true } }

export function toKey(date) {
  const d = new Date(date);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function addDays(key, days) {
  const [y, m, d] = key.split("-").map(Number);
  const date = new Date(y, m - 1, d + days);
  return toKey(date);
}

/** Last `count` day keys ending at `endKey`, oldest first. */
export function lastDays(endKey, count) {
  return Array.from({ length: count }, (_, i) => addDays(endKey, i - (count - 1)));
}

export function createHabit(name, todayKey, id = `${Date.now()}`) {
  const trimmed = String(name || "").trim();
  if (!trimmed) throw new Error("Habit name is required");
  return { id, name: trimmed.slice(0, 60), createdAt: todayKey, done: {} };
}

/** Returns a new habit with `dayKey` toggled; input is not mutated. */
export function toggleDay(habit, dayKey) {
  const done = { ...habit.done };
  if (done[dayKey]) delete done[dayKey];
  else done[dayKey] = true;
  return { ...habit, done };
}

/**
 * Current streak ending today. If today is not done yet, the streak
 * still counts up to yesterday (the day is not over).
 */
export function currentStreak(habit, todayKey) {
  let cursor = habit.done[todayKey] ? todayKey : addDays(todayKey, -1);
  let streak = 0;
  while (habit.done[cursor]) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

/** Longest run of consecutive done days ever recorded. */
export function bestStreak(habit) {
  const days = Object.keys(habit.done).filter((k) => habit.done[k]).sort();
  let best = 0;
  let run = 0;
  let prev = null;
  for (const day of days) {
    run = prev && addDays(prev, 1) === day ? run + 1 : 1;
    best = Math.max(best, run);
    prev = day;
  }
  return best;
}

/** Completion over the last `window` days (0–100, rounded). */
export function completionRate(habit, todayKey, window = 30) {
  const days = lastDays(todayKey, window).filter((d) => d >= habit.createdAt);
  if (!days.length) return 0;
  const done = days.filter((d) => habit.done[d]).length;
  return Math.round((done / days.length) * 100);
}

export function totalDone(habit) {
  return Object.values(habit.done).filter(Boolean).length;
}
