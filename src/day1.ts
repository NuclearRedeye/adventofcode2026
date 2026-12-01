import assert from 'node:assert/strict';
import { readFile } from './utils/file-utils.ts';


const day = 1;

function prepareData(data: string[]): number[] {
  const retVal: number[] = [];

  for (const line of data){
    retVal.push(parseInt(line));
  }

  return retVal;
};

type Compare = (a: [number, number], b: [number, number]) => number;

function getProduct(data: number[], compare: Compare, count: number): number {
  let retVal = 1;
  const frequency: Map<number, number> = new Map<number, number>();
  for (const value of data) {
    frequency.set(value, (frequency.get(value) ?? 0) + 1);
  }

  const sorted = [...frequency].sort(compare);

  for (let i = 0; i < count && i < sorted.length; i++) {
    retVal *= sorted[i][0];
  }

  return retVal;
};

function exercise1(data: number[]): number {
  const sortDesc: Compare = ([, a], [, b]) => { return b - a };
  return getProduct(data, sortDesc, 3);
};

function exercise2(data: number[]): number {
  const sortAsc: Compare = ([, a], [, b]) => { return a - b };
  return getProduct(data, sortAsc, 3);
};


console.log(`Advent of Code 2026: Day ${day}`);

// Load data
const test = prepareData(await readFile(`./data/day${day}/sample.txt`));
const real = prepareData(await readFile(`./data/day${day}/data.txt`));

// Exercise 1: Test Case
assert.equal(exercise1(test), 186276, "Exercise 1");

let answer = exercise1(real);
console.log(`Day ${day} Exercise 1 = ${answer}`);

// Exercise 2: Test Case
assert.equal(exercise2(test), 19305, "Exercise 2");

answer = exercise2(real);
console.log(`Day ${day} Exercise 2 = ${answer}`);
