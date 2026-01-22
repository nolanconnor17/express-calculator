const { findMean, findMedian, findMode, createFrequencyCounter } = require("./helpers");

describe("findMean", function() {
  test("calculates the mean of a set of numbers", function() {
    expect(findMean([1, 3, 5, 7])).toBe(4);
  });

  test("calculates mean with different numbers", function() {
    expect(findMean([2, 4, 6])).toBe(4);
  });
});

describe("findMedian", function() {
  test("finds median with odd number of values", function() {
    expect(findMedian([3, 1, 2])).toBe(2);
  });

  test("finds median with even number of values", function() {
    expect(findMedian([1, 2, 3, 4])).toBe(2.5);
  });
});

describe("findMode", function() {
  test("finds the most frequent number", function() {
    expect(findMode([1, 2, 2, 3])).toBe(2);
  });

  test("finds mode when a number appears many times", function() {
    expect(findMode([1, 1, 1, 2, 3])).toBe(1);
  });
});

describe("createFrequencyCounter", function() {
  test("creates a frequency counter object", function() {
    expect(createFrequencyCounter([1, 2, 2, 3, 3, 3])).toEqual({
      1: 1,
      2: 2,
      3: 3
    });
  });
});