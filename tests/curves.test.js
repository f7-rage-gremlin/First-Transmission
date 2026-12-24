const test = require("node:test");
const assert = require("node:assert/strict");
const config = require("../site/js/config.js");
const curves = require("../site/js/curves.js");

test("curve coordinates are finite at representative angles", () => {
  for (const t of [0, Math.PI / 4, Math.PI, Math.PI * 2, 20]) {
    const point = curves.pointAt(t, config.curve);
    assert.ok(Number.isFinite(point.x));
    assert.ok(Number.isFinite(point.y));
  }
});

test("the origin point matches the configured radii", () => {
  const point = curves.pointAt(0, config.curve);
  assert.equal(point.x, (config.curve.R - config.curve.r) + config.curve.d);
  assert.equal(point.y, 0);
});

test("animation duration and curve parameters are usable", () => {
  assert.ok(config.curve.durationMs >= 0);
  assert.ok(config.curve.R > config.curve.r);
  assert.ok(config.curve.r > 0);
  assert.ok(config.curve.turns > 0);
});
