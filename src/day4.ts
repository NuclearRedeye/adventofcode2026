import assert from 'node:assert/strict';
import { readFile } from './utils/file-utils.ts';

const day = 4;

type PuzzleInput = string[];

function prepareData(data: string[]): PuzzleInput {
  const retVal: PuzzleInput = [];

  for (const line of data) {
    if (line.length <= 0) {
      continue;
    }
    retVal.push(line);
  }

  return retVal;
};

function exercise1(data: PuzzleInput): number {
  let retVal: number = 0;
  for (const barcode of data) {
    let score = barcode.length; // default to string length, which is the worse potential score.
    // 1. Iterate based on segment size.
    for (let k = 1; k <= barcode.length; k++) {

      // 2. If the current segment size is not divisible, skip.
      //if (barcode.length % k !== 0) {
      //  continue;
      //}

      // 3. Now, get the segment.
      const segment = [...barcode.substring(0, k)];

      // 4. For each char in the segment, check..
      //    - If it is compatible with the char in the the following segments.
      //    - If it is a ?, but the target is a char, then make it the first know char.
      let match = true;
      for (let i = 0; i < segment.length; i++) {
        for (let ii = i + k; ii < barcode.length; ii += k) {

          // 4.1 Set the first seen char.
          if (segment[i] === '?' && barcode[ii] !== '?') {
            segment[i] = barcode[ii];
          }

          // 4.2 Is it a match
          if (barcode[ii] !== '?' && segment[i] !== barcode[ii]) {
            match = false;
            break;
          }
        }

        if (!match) {
          break;
        }
      }

      if (match) {
        score = k;
        break;
      }
    }
    retVal += score;
  }
  return retVal;
};

function exercise2(data: PuzzleInput): number {
  const retVal: number = 0;
  return retVal;
};


console.log(`Advent of Code 2026: Day ${day}`);

// Load data
const sample1 = prepareData(await readFile(`./data/day${day}/sample.txt`));
const real = prepareData(await readFile(`./data/day${day}/data.txt`));

// Exercise 1: Test Case
assert.equal(exercise1(sample1), 16, "Exercise 1");

let answer = exercise1(real);
console.log(`Day ${day} Exercise 1 = ${answer}`);

// // Exercise 2: Test Case
// assert.equal(exercise2(sample5), 1, "Exercise 2.1");
// assert.equal(exercise2(sample6), 6, "Exercise 2.2");
// assert.equal(exercise2(sample7), 5, "Exercise 2.3");
// assert.equal(exercise2(sample8), 196, "Exercise 2.4");

// answer = exercise2(real);
// console.log(`Day ${day} Exercise 2 = ${answer}`);
