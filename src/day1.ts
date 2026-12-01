import { readFile } from './utils/file-utils.ts';

const day = 1;

function prepareData(data: string[]): number[] {
  const retVal: number[] = [];

  for (const line of data){
    retVal.push(parseInt(line));
  }

  return retVal;
};

function exercise1(data: number[]): number {
  let retVal = 1;
  let frequency: Map<number, number> = new Map<number, number>();
  for (const value of data) {
    frequency.set(value, frequency.has(value) ? frequency.get(value) as number + 1 : 1)
  }

  const sorted = [...frequency].sort(([, a], [, b]) => b - a);

  for (let i = 0; i < 3 && i < sorted.length; i++) {
    retVal *= sorted[i][0];
  }

  return retVal;
};

function exercise2(data: number[]): number {
  let retVal = 1;
  let frequency: Map<number, number> = new Map<number, number>();
  for (const value of data) {
    frequency.set(value, frequency.has(value) ? frequency.get(value) as number + 1 : 1)
  }

  const sorted = [...frequency].sort(([, a], [, b]) => a - b);

  for (let i = 0; i < 3 && i < sorted.length; i++) {
    retVal *= sorted[i][0];
  }

  return retVal;
};


console.log(`Advent of Code 2026: Day ${day}`);

// Load data
const test = prepareData(await readFile(`./data/day${day}/sample.txt`));
const real = prepareData(await readFile(`./data/day${day}/data.txt`));

// Exercise 1: Test Case
let answer = exercise1(test);
console.assert(answer === 186276);

answer = exercise1(real);
console.log(`Day ${day} Exercise 1 = ${answer}`);

// Exercise 2: Test Case
answer = exercise2(test);
console.assert(answer === 193050);

answer = exercise2(real);
console.log(`Day ${day} Exercise 2 = ${answer}`);
