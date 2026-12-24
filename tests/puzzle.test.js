const test = require("node:test");
const assert = require("node:assert/strict");
const config = require("../site/js/config.js");
const puzzle = require("../site/js/puzzle.js");

test("the configured answer unlocks the puzzle", () => {
  assert.equal(puzzle.checkAnswer("27", config.puzzle).correct, true);
});

test("wrong, blank and non-numeric answers are rejected", () => {
  assert.equal(puzzle.checkAnswer("26", config.puzzle).correct, false);
  assert.equal(puzzle.checkAnswer("", config.puzzle).empty, true);
  assert.equal(puzzle.checkAnswer("hello", config.puzzle).correct, false);
});

test("hints progress and remain within their range", () => {
  assert.match(puzzle.getHint(0, config.puzzle), /subtracting/i);
  assert.match(puzzle.getHint(99, config.puzzle), /next jump/i);
});

test("the sequence differences lead to the configured answer", () => {
  const values = config.puzzle.sequence;
  const differences = values.slice(1).map((value, index) => value - values[index]);
  assert.deepEqual(differences, [3, 4, 5, 6]);
  assert.equal(values.at(-1) + differences.at(-1) + 1, config.puzzle.answer);
});
