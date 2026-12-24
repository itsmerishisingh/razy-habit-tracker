import {
  bestStreak, completionRate, createHabit, currentStreak,
  lastDays, toKey, toggleDay, totalDone,
} from "./habits.js";

const KEY = "razy-habit-tracker-v1";
const $ = (id) => document.getElementById(id);
const today = toKey(new Date());

let habits = [];
try {
  habits = JSON.parse(localStorage.getItem(KEY)) || [];
} catch {
  habits = [];
}

function save() {
  localStorage.setItem(KEY, JSON.stringify(habits));
}

function toast(msg) {
  $("toast").textContent = msg;
  setTimeout(() => ($("toast").textContent = ""), 1800);
}

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function render() {
  $("empty").style.display = habits.length ? "none" : "";
  const days = lastDays(today, 14);
  $("list").innerHTML = habits.map((h) => `
    <article class="habit">
      <div class="head">
        <h2>${escapeHtml(h.name)}</h2>
        <button type="button" class="delete" data-delete="${h.id}" aria-label="Delete ${escapeHtml(h.name)}">Delete</button>
      </div>
      <p class="stats">
        <span>🔥 ${currentStreak(h, today)} day streak</span>
        <span>Best ${bestStreak(h)}</span>
        <span>${completionRate(h, today)}% last 30 days</span>
        <span>${totalDone(h)} total</span>
      </p>
      <div class="days" role="group" aria-label="Last 14 days for ${escapeHtml(h.name)}">
        ${days.map((d) => `
          <button type="button" class="day${h.done[d] ? " done" : ""}${d === today ? " today" : ""}"
            data-toggle="${h.id}" data-day="${d}"
            aria-pressed="${Boolean(h.done[d])}"
            title="${d}">${d.slice(8)}</button>`).join("")}
      </div>
      <button type="button" class="today-btn" data-toggle="${h.id}" data-day="${today}">
        ${h.done[today] ? "✓ Done today — tap to undo" : "Mark today done"}
      </button>
    </article>`).join("");
}

$("add").addEventListener("submit", (e) => {
  e.preventDefault();
  try {
    habits.push(createHabit($("name").value, today));
    $("name").value = "";
    save();
    render();
    toast("Habit added.");
  } catch {
    toast("Type a habit name first.");
  }
});

$("list").addEventListener("click", (e) => {
  const toggle = e.target.closest("[data-toggle]");
  const del = e.target.closest("[data-delete]");
  if (toggle) {
    habits = habits.map((h) =>
      h.id === toggle.dataset.toggle ? toggleDay(h, toggle.dataset.day) : h);
    save();
    render();
  } else if (del) {
    habits = habits.filter((h) => h.id !== del.dataset.delete);
    save();
    render();
    toast("Habit deleted.");
  }
});

render();
