const iterations = 1000000;

console.log(`Comparing ID generation strategies over ${iterations} iterations...`);

const startRandom = performance.now();
for (let i = 0; i < iterations; i++) {
  const id = `tr-${Math.random().toString(36).slice(2, 11)}`;
}
const endRandom = performance.now();
const timeRandom = endRandom - startRandom;

const prefix = 'xxxx';
let counter = 0;
const startCounter = performance.now();
for (let i = 0; i < iterations; i++) {
  const id = `tr-${prefix}-${++counter}`;
}
const endCounter = performance.now();
const timeCounter = endCounter - startCounter;

console.log(`Math.random ID: ${timeRandom.toFixed(2)}ms`);
console.log(`Counter ID: ${timeCounter.toFixed(2)}ms`);
console.log(`Improvement: ${(((timeRandom - timeCounter) / timeRandom) * 100).toFixed(2)}%`);
