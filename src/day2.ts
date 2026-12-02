import assert from 'node:assert/strict';
import { readFile } from './utils/file-utils.ts';

const day = 2;

function prepareData(data: string[]): string {
  return data[0];
};

const order: string = "roygbv";
const futhest: string = "rvbgyo";

function exercise1(data: string): number {
  let retVal: number = 0;
  let cursor = 0;

  for (let i = 0; i < data.length; i++) {
    let steps = 1;
    let next = (cursor + 1 >= order.length) ? 0 : cursor + 1;

    while (order[next] != data[i]) {
      next++;
      steps++;
      if (next >= order.length) {
        next = 0;
      }
    }

    // We have a match
    cursor = next;
    retVal += steps;
  }
  return retVal;
};

function exercise2(data: string): number {
  const sorted: string[] = [];
  for (const char of futhest) {
    for (const value of data) {
      if (char === value) {
        sorted.push(value);
      }
    }
  }
  return exercise1(sorted.join(''));
};


console.log(`Advent of Code 2026: Day ${day}`);

// Load data
const test = prepareData(await readFile(`./data/day${day}/sample.txt`));
const real = prepareData(await readFile(`./data/day${day}/data.txt`));

// Exercise 1: Test Case
assert.equal(exercise1(test), 11, "Exercise 1.1");
assert.equal(exercise1('vbgyor'), 30, "Exercise 1.2");
assert.equal(exercise1('vvvvvv'), 35, "Exercise 1.3");

let answer = exercise1(real);
console.log(`Day ${day} Exercise 1 = ${answer}`);

// Exercise 2: Test Case
assert.equal(exercise2('rybryb'), 32, "Exercise 2.1");
assert.equal(exercise2('vrvbvg'), 33, "Exercise 2.2");
assert.equal(exercise2('groovyyoyo'), 55, "Exercise 2.3");
assert.equal(exercise2('roygbvroygbvroygbv'), 103, "Exercise 2.4");

answer = exercise2(real);
console.log(`Day ${day} Exercise 2 = ${answer}`);
