"use strict";

const Arcade = (() => {
  const day = 86400000;
  const start = Date.UTC(2026, 11, 17);

  function dayNumber(time = Date.now()) {
    return Math.floor((time - start) / day);
  }

  function dailyIndex(date, count) {
    return ((date % count) + count) % count;
  }

  function round(guesses, puzzle) {
    const valid = [];
    for (const line of Array.isArray(guesses) ? guesses : []) {
      if (!Number.isInteger(line) || !puzzle.code[line - 1]?.trim() || valid.includes(line)) continue;
      valid.push(line);
      if (line === puzzle.line || valid.length === 3) break;
    }
    const won = valid.includes(puzzle.line);
    return { guesses: valid, won, done: won || valid.length === 3,
      lives: 3 - valid.length + Number(won) };
  }

  function streak(today, wins) {
    const last = wins.has(today) ? today : today - 1;
    let n = 0;
    while (wins.has(last - n)) n++;
    return n;
  }

  function summary(label, state, url) {
    const squares = state.guesses.map((_, i) => state.won && i === state.guesses.length - 1 ? "🟩" : "🟥");
    return "Patch Arcade " + label + "  " + (state.won ? state.guesses.length : "X") +
      "/3\n" + squares.join("") + "\nCan you spot the bug?\n" + url;
  }
  // Keyboard shortcuts: 1-9 picks a line, D returns from practice to the daily
  // puzzle. Ignored with Ctrl, Alt or Meta, on key repeat and while a dialog is
  // open; D is also ignored with Shift and during the daily puzzle.
  function shortcut(event, { dailyMode, dialogOpen }) {
    if (dialogOpen || event.ctrlKey || event.metaKey || event.altKey || event.repeat) return null;
    if (/^[1-9]$/.test(event.key)) return { line: Number(event.key) };
    if (!dailyMode && !event.shiftKey && event.key.toLowerCase() === "d") return { daily: true };
    return null;
  }

  return { dayNumber, dailyIndex, round, streak, summary, shortcut };
})();
if (typeof module !== "undefined") module.exports = Arcade;
