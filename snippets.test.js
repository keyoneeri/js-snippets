const test = require("node:test");
const assert = require("node:assert/strict");
const { slugify, chunk, formatDuration, groupBy, truncate } = require("./snippets.js");

test("groupBy collects items that share a value", () => {
  const apple = { name: "apple", type: "fruit" };
  const carrot = { name: "carrot", type: "vegetable" };
  const pear = { name: "pear", type: "fruit" };
  const groups = groupBy([apple, carrot, pear], "type");
  assert.deepEqual([...groups.keys()], ["fruit", "vegetable"]);
  assert.deepEqual(groups.get("fruit"), [apple, pear]);
  assert.equal(groupBy([], "type").size, 0);
});

test("truncate shortens long text and leaves short text alone", () => {
  assert.equal(truncate("hello", 5), "hello");
  assert.equal(truncate("hello world", 8), "hello w…");
  assert.equal(truncate("hello world", 7), "hello…");
  assert.throws(() => truncate("hello", 0), RangeError);
});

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
