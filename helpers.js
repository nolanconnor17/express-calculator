/**
 * Parse and validate a comma-separated string of numbers
 * Returns an array of numbers or an Error object
 */
function convertAndValidateNumsArray(numsAsStrings) {
  let result = [];

  for (let i = 0; i < numsAsStrings.length; i++) {
    let num = Number(numsAsStrings[i]);

    if (Number.isNaN(num)) {
      return new Error(`The value '${numsAsStrings[i]}' at index ${i} is not a valid number.`);
    }

    result.push(num);
  }

  return result;
}

/**
 * Calculate the mean (average) of an array of numbers
 */
function findMean(nums) {
  if (nums.length === 0) return 0;
  
  return nums.reduce(function(acc, cur) {
    return acc + cur;
  }, 0) / nums.length;
}

/**
 * Calculate the median (middle value) of an array of numbers
 */
function findMedian(nums) {
  // Sort a copy of the array
  let sorted = nums.slice().sort((a, b) => a - b);
  let middleIndex = Math.floor(sorted.length / 2);
  let median;

  if (sorted.length % 2 === 0) {
    median = (sorted[middleIndex - 1] + sorted[middleIndex]) / 2;
  } else {
    median = sorted[middleIndex];
  }

  return median;
}

/**
 * Build a frequency counter object from an array
 */
function createFrequencyCounter(arr) {
  return arr.reduce(function(acc, next) {
    acc[next] = (acc[next] || 0) + 1;
    return acc;
  }, {});
}

/**
 * Calculate the mode (most frequent value) of an array of numbers
 */
function findMode(nums) {
  let freqCounter = createFrequencyCounter(nums);

  let count = 0;
  let mostFrequent;

  for (let key in freqCounter) {
    if (freqCounter[key] > count) {
      mostFrequent = key;
      count = freqCounter[key];
    }
  }

  return +mostFrequent;
}

module.exports = {
  convertAndValidateNumsArray,
  findMean,
  findMedian,
  findMode,
  createFrequencyCounter
};