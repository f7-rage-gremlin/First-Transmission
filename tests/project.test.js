const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

test("all browser scripts and styles referenced by the page exist", () => {
  const html = read("site/index.html");
  const references = [...html.matchAll(/(?:src|href)="([^"]+)"/g)]
    .map((match) => match[1])
    .filter((ref) => !ref.startsWith("http") && !ref.startsWith("#"));
  for (const reference of references) {
    assert.ok(fs.existsSync(path.join(root, "site", reference)), reference + " is missing");
  }
});

test("the filesystem clue is outside the browser document root", () => {
  assert.ok(fs.existsSync(path.join(root, "mystery/first-transmission.txt")));
  assert.equal(fs.existsSync(path.join(root, "site/mystery/first-transmission.txt")), false);
});

test("the browser project makes no external network requests", () => {
  const files = ["site/index.html", "site/styles.css", "site/js/config.js", "site/js/main.js"];
  for (const file of files) {
    const content = read(file);
    assert.doesNotMatch(content, /https?:\/\//i, file + " contains an external URL");
  }
});

test("the page includes accessible status and reduced-motion support", () => {
  assert.match(read("site/index.html"), /aria-live/);
  assert.match(read("site/styles.css"), /prefers-reduced-motion/);
  assert.match(read("site/index.html"), /skip-animation/);
});
