const test = require("node:test");
const assert = require("node:assert/strict");
const { slugify, chunk, formatDuration } = require("./snippets.js");

test("slugify makes URL-friendly text", () => {
  assert.equal(slugify("  Hello, World! "), "hello-world");
  assert.equal(slugify("Café au lait"), "cafe-au-lait");
});

test("chunk splits an array into groups", () => {
  assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
  assert.deepEqual(chunk([], 3), []);
  assert.throws(() => chunk([1], 0), RangeError);
});

test("formatDuration skips empty units", () => {
  assert.equal(formatDuration(3723), "1h 2m 3s");
  assert.equal(formatDuration(3600), "1h");
  assert.equal(formatDuration(0), "0s");
});
