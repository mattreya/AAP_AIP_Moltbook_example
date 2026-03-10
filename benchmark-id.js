import { performance } from 'perf_hooks';

const iterations = 1000000;

function mathRandomId() {
  return `tr-${Math.random().toString(36).slice(2, 11)}`;
}

const prefix = Math.random().toString(36).slice(2, 6);
let counter = 0;
function counterId() {
  return `tr-${prefix}-${++counter}`;
}

console.log('Starting benchmark...');

let start = performance.now();
for (let i = 0; i < iterations; i++) {
  mathRandomId();
}
let end = performance.now();
console.log(`Math.random ID: ${end - start}ms`);

counter = 0;
start = performance.now();
for (let i = 0; i < iterations; i++) {
  counterId();
}
end = performance.now();
console.log(`Counter ID: ${end - start}ms`);
