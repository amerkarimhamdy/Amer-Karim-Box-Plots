import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const B = require("../lib.js");

test("values are read from text and put in order", () => {
  assert.deepEqual(B.parseValues("5, 3 9,1"), [1, 3, 5, 9]);
  assert.deepEqual(B.parseValues([7, 2, 4]), [2, 4, 7]);
});

test("the median of an even and an odd count", () => {
  assert.equal(B.median([1, 2, 3, 4]), 2.5);
  assert.equal(B.median([1, 2, 3]), 2);
  assert.equal(B.median([4, 4, 4]), 4);
});

test("the quartiles of an odd count leave the middle value out of both halves", () => {
  const q = B.quartiles([1, 2, 3, 4, 5]);
  assert.equal(q.q1, 1.5);
  assert.equal(q.q2, 3);
  assert.equal(q.q3, 4.5);
  const r = B.quartiles([3, 1, 4, 1, 5, 9, 2, 6, 5]);
  assert.equal(r.q2, 4);
  assert.equal(r.q1, 1.5);
  assert.equal(r.q3, 5.5);
});

test("the quartiles of an even count split the halves evenly", () => {
  const q = B.quartiles([1, 2, 3, 4, 5, 6, 7, 8]);
  assert.equal(q.q2, 4.5);
  assert.equal(q.q1, 2.5);
  assert.equal(q.q3, 6.5);
});

test("the five numbers and the interquartile range", () => {
  const s = B.summary([1, 2, 3, 4, 5, 6, 7, 8]);
  assert.equal(s.minimum, 1);
  assert.equal(s.maximum, 8);
  assert.equal(s.median, 4.5);
  assert.equal(s.iqr, 4);
  assert.equal(s.range, 7);
  assert.equal(s.count, 8);
});

test("an outlier beyond the fences is named and the whisker stops at the last value inside", () => {
  const s = B.summary([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 40]);
  assert.equal(s.q1, 3);
  assert.equal(s.q3, 9);
  assert.equal(s.iqr, 6);
  assert.equal(s.upperFence, 18);
  assert.deepEqual(s.outliers, [40]);
  assert.equal(s.whiskerHigh, 10);
  assert.equal(s.maximum, 40);
});

test("no outlier when the data is tight", () => {
  const s = B.summary([10, 11, 12, 13, 14]);
  assert.deepEqual(s.outliers, []);
  assert.equal(s.whiskerLow, 10);
  assert.equal(s.whiskerHigh, 14);
  assert.equal(s.iqr, 3);
  assert.equal(s.q1, 10.5);
  assert.equal(s.q3, 13.5);
});

test("two sets compared, and what it refuses", () => {
  const c = B.compare([1, 2, 3, 4, 5], [10, 20, 30, 40, 50]);
  assert.equal(c.higherMedian, "التانية");
  assert.equal(c.widerSpread, "التانية");
  assert.throws(() => B.parseValues("5"), /قيمتين على الأقل/);
  assert.throws(() => B.parseValues("1, abc"), /مش رقم/);
  assert.throws(() => B.parseValues(5), /كأرقام مفصولة/);
  assert.throws(() => B.median([]), /مفيش قيم/);

  const code = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const box = { Math: Math, Number: Number, Array: Array, String: String, isFinite: isFinite };
  box.globalThis = box;
  vm.createContext(box);
  vm.runInContext(code, box);
  assert.equal(typeof box.BoxPlots.summary, "function");
  const s = box.BoxPlots.summary([1, 2, 3, 4, 5, 6, 7, 8]);
  assert.equal(s.median, 4.5);
  assert.equal(s.iqr, 4);
});