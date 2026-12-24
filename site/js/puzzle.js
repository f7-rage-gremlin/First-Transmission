(function (root) {
  "use strict";

  function checkAnswer(value, puzzle) {
    const text = String(value).trim();
    if (text === "") return { correct: false, empty: true };
    const number = Number(text);
    if (!Number.isFinite(number)) return { correct: false, empty: false };
    return { correct: number === puzzle.answer, empty: false };
  }

  function getHint(index, puzzle) {
    const hints = puzzle.hints || [];
    if (hints.length === 0) return "";
    const safeIndex = Math.max(0, Math.min(Math.floor(index), hints.length - 1));
    return hints[safeIndex];
  }

  const api = { checkAnswer, getHint };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.TransmissionPuzzle = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
