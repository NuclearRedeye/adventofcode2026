import type { Vector } from './types/vector.ts';

import assert from 'node:assert/strict';
import { readFile } from './utils/file-utils.ts';
import * as vu from './utils/vector-utils.ts';
import * as au from './utils/array-utils.ts';

const day = 3;

type PuzzleInput = string[][];

function prepareData(data: string[]): PuzzleInput {
  const retVal: PuzzleInput = [];

  for (const line of data) {
    if (line.length <= 0) continue;
    retVal.push([...line]);
  }

  return retVal;
};

const cardinals: Vector[] = [
  {x: 0, y: 1}, // Down
  {x: 1, y: 0},  // Right
  {x: 1, y: 1},  // Down + Right
];

function exercise1(data: PuzzleInput): number {
  let retVal: number = 0;
  for (let y = 0; y < data.length; y++) {
    for (let x = 0; x < data[y].length; x++) {
      // 1. was this tree? If not, continue
      if (data[y][x] !== '#') {
        continue;
      }

      //console.log(`Tree: (${x}, ${y})`);

      let depth = 0;
      let inBounds = true;
      while (inBounds) {
        depth += 1;
        let numTrees = 1;

        // calculate the next indices to consider
        const next: Vector[] = [];
        for (const cardinal of cardinals) {
          const scaled = vu.scale(cardinal, depth);
          const candidate = vu.add(vu.create(x, y), scaled);
          //console.log(`Candidate: (${candidate.x}, ${candidate.y})`);
          next.push(candidate);
        };

        // For each new index..
        for (const vector of next) {
          // 1. make sure it's in bounds...
          if (!au.isInBounds2d(data, vector)) {
            inBounds = false;
            break;
          }

          // 2. if it was a tree, count it.
          if (data[vector.y][vector.x] === '#') {
            numTrees += 1;
          }
        }

        // Was it a valid rectangle of trees? If so, score it.
        if (numTrees === 4) {
          retVal += 1;
        }
      }
    }
  }
  return retVal;
};

function exercise2(data: PuzzleInput): number {
  const retVal: number = 0;
  return retVal;
};


console.log(`Advent of Code 2026: Day ${day}`);

// Load data
const sample1 = prepareData(await readFile(`./data/day${day}/sample1.txt`));
const sample2 = prepareData(await readFile(`./data/day${day}/sample2.txt`));
const sample3 = prepareData(await readFile(`./data/day${day}/sample3.txt`));
const sample4 = prepareData(await readFile(`./data/day${day}/sample4.txt`));
const sample5 = prepareData(await readFile(`./data/day${day}/sample5.txt`));
const sample6 = prepareData(await readFile(`./data/day${day}/sample6.txt`));
const sample7 = prepareData(await readFile(`./data/day${day}/sample7.txt`));
const sample8 = prepareData(await readFile(`./data/day${day}/sample8.txt`));

const real = prepareData(await readFile(`./data/day${day}/data.txt`));

// Exercise 1: Test Case
assert.equal(exercise1(sample1), 1, "Exercise 1.1");
assert.equal(exercise1(sample2), 2, "Exercise 1.2");
assert.equal(exercise1(sample3), 5, "Exercise 1.3");
assert.equal(exercise1(sample4), 30, "Exercise 1.4");

let answer = exercise1(real);
console.log(`Day ${day} Exercise 1 = ${answer}`);

// Exercise 2: Test Case
//assert.equal(exercise2(sample5), 1, "Exercise 2.1");
//assert.equal(exercise2(sample6), 6, "Exercise 2.2");
//assert.equal(exercise2(sample7), 5, "Exercise 2.3");
//assert.equal(exercise2(sample8), 196, "Exercise 2.4");

answer = exercise2(real);
console.log(`Day ${day} Exercise 2 = ${answer}`);
