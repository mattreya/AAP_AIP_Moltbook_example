import { verifyTrace } from '@mnemom/agent-alignment-protocol';

function originalId() {
  return `tr-${Math.random().toString(36).slice(2, 11)}`;
}

let counter = 0;
const prefix = `tr-${Math.random().toString(36).slice(2, 6)}-`;
function optimizedId() {
  return `${prefix}${++counter}`;
}

const iterations = 1000000;

console.time('Math.random');
for (let i = 0; i < iterations; i++) {
  originalId();
}
console.timeEnd('Math.random');

console.time('Counter');
for (let i = 0; i < iterations; i++) {
  optimizedId();
}
console.timeEnd('Counter');
