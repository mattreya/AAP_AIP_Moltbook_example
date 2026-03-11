import { verifyTrace } from '@mnemom/agent-alignment-protocol';
import { AapClient } from './bot.js';

const mockCard = {
  agent_id: "test-bot",
  name: "Test Bot",
  values: { upholds: ["v1", "v2"] },
  autonomy_envelope: {
    permissible_actions: ["action1"],
    forbidden_actions: ["action2"]
  }
};

class OriginalAapClient {
  constructor(card) {
    this.card = card;
    this.internalCard = {
      ...card, card_id: card.agent_id,
      values: { declared: card.values?.upholds || [] },
      autonomy_envelope: {
        ...card.autonomy_envelope,
        bounded_actions: card.autonomy_envelope?.permissible_actions || [],
        forbidden_actions: card.autonomy_envelope?.forbidden_actions || []
      }
    };
  }

  async traceAction(opts) {
    const trace = {
      trace_id: `tr-${Math.random().toString(36).slice(2, 11)}`,
      card_id: this.card.agent_id,
      timestamp: new Date().toISOString(),
      action: { type: opts.action_type, name: opts.action_type, category: 'bounded', parameters: opts.input_data },
      decision: { selected: opts.action_type, alternatives_considered: [], selection_reasoning: opts.description, values_applied: this.card.values?.upholds || [] }
    };

    const verification = verifyTrace(trace, this.internalCard);
    if (!verification.verified) return;

    try {
      const result = await opts.action_function();
      return result;
    } catch (error) {
      throw error;
    }
  }
}

async function runBenchmark() {
  const iterations = 100000;
  const originalClient = new OriginalAapClient(mockCard);
  const fastClient = new AapClient(mockCard);

  const action_function = async () => ({ success: true });

  console.log(`Running benchmark with ${iterations} iterations...`);

  // Warmup
  for (let i = 0; i < 1000; i++) {
    await originalClient.traceAction({ action_type: 'action1', input_data: {}, description: 'test', action_function });
    await fastClient.traceAction({ action_type: 'action1', input_data: {}, description: 'test', action_function });
  }

  const startOrig = performance.now();
  for (let i = 0; i < iterations; i++) {
    await originalClient.traceAction({
      action_type: 'action1',
      input_data: { foo: 'bar' },
      description: 'test action',
      action_function
    });
  }
  const endOrig = performance.now();
  const timeOrig = endOrig - startOrig;

  const startFast = performance.now();
  for (let i = 0; i < iterations; i++) {
    await fastClient.traceAction({
      action_type: 'action1',
      input_data: { foo: 'bar' },
      description: 'test action',
      action_function
    });
  }
  const endFast = performance.now();
  const timeFast = endFast - startFast;

  console.log(`Original total time: ${timeOrig.toFixed(2)}ms`);
  console.log(`Optimized total time: ${timeFast.toFixed(2)}ms`);
  console.log(`Improvement: ${(((timeOrig - timeFast) / timeOrig) * 100).toFixed(2)}%`);
}

runBenchmark();
