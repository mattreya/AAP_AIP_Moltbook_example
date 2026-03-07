
import { verifyTrace } from '@mnemom/agent-alignment-protocol';

const card = {
  agent_id: "moltbook-bot-001",
  name: "Moltbook Bot",
  values: { upholds: ["user_privacy", "data_integrity", "transparency"] },
  autonomy_envelope: {
    permissible_actions: ["post-message-to-moltbook"],
    forbidden_actions: ["delete-moltbook-content"]
  }
};

const internalCard = {
  ...card, card_id: card.agent_id,
  values: { declared: card.values?.upholds || [] },
  autonomy_envelope: {
    ...card.autonomy_envelope,
    bounded_actions: card.autonomy_envelope?.permissible_actions || [],
    forbidden_actions: card.autonomy_envelope?.forbidden_actions || []
  }
};

function originalIdGen() {
  return `tr-${Math.random().toString(36).slice(2, 11)}`;
}

const idPrefix = `tr-${Math.random().toString(36).slice(2, 6)}`;
let counter = 0;
function optimizedIdGen() {
  return `${idPrefix}-${++counter}`;
}

const iterations = 1000000; // Increase iterations for more stability

console.log(`Comparing ID Generation (${iterations} iterations)...`);
console.time('Original ID Gen');
for (let i = 0; i < iterations; i++) originalIdGen();
console.timeEnd('Original ID Gen');

console.time('Optimized ID Gen');
for (let i = 0; i < iterations; i++) optimizedIdGen();
console.timeEnd('Optimized ID Gen');

const FROZEN_EMPTY_ARRAY = Object.freeze([]);
const FROZEN_VALUES = Object.freeze([...(card.values?.upholds || [])]);
const FROZEN_INTERNAL_CARD = Object.freeze({
    ...internalCard,
    values: Object.freeze({ declared: FROZEN_VALUES }),
    autonomy_envelope: Object.freeze({
        ...internalCard.autonomy_envelope,
        bounded_actions: Object.freeze([...internalCard.autonomy_envelope.bounded_actions]),
        forbidden_actions: Object.freeze([...internalCard.autonomy_envelope.forbidden_actions])
    })
});

console.log('\nComparing Object Creation and verifyTrace...');

function runOriginal() {
    const trace = {
        trace_id: originalIdGen(),
        card_id: card.agent_id,
        timestamp: new Date().toISOString(),
        action: { type: 'post-message-to-moltbook', name: 'post-message-to-moltbook', category: 'bounded', parameters: {} },
        decision: { selected: 'post-message-to-moltbook', alternatives_considered: [], selection_reasoning: 'test', values_applied: card.values?.upholds || [] }
    };
    verifyTrace(trace, internalCard);
}

function runOptimized() {
    const trace = {
        trace_id: optimizedIdGen(),
        card_id: card.agent_id,
        timestamp: new Date().toISOString(),
        action: { type: 'post-message-to-moltbook', name: 'post-message-to-moltbook', category: 'bounded', parameters: {} },
        decision: { selected: 'post-message-to-moltbook', alternatives_considered: FROZEN_EMPTY_ARRAY, selection_reasoning: 'test', values_applied: FROZEN_VALUES }
    };
    verifyTrace(trace, FROZEN_INTERNAL_CARD);
}

console.time('Original traceAction');
for (let i = 0; i < 100000; i++) runOriginal();
console.timeEnd('Original traceAction');

console.time('Optimized traceAction');
for (let i = 0; i < 100000; i++) runOptimized();
console.timeEnd('Optimized traceAction');
