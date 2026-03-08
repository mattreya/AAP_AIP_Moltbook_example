
import { AapClient } from './bot.js';

const card = {
  agent_id: "moltbook-bot-001",
  name: "Moltbook Interaction Bot",
  values: { upholds: ["transparency", "accuracy"] },
  autonomy_envelope: { permissible_actions: ["post-message-to-moltbook"] }
};

const client = new AapClient(card);
const iterations = 100000;

async function runBenchmark() {
  console.log(`Running benchmark with ${iterations} iterations...`);
  const start = performance.now();
  for (let i = 0; i < iterations; i++) {
    await client.traceAction({
      action_type: 'post-message-to-moltbook',
      input_data: { content: 'test' },
      description: 'test',
      async action_function() { return { success: true }; }
    });
  }
  const end = performance.now();
  console.log(`Total time: ${(end - start).toFixed(2)}ms`);
  console.log(`Average time per trace: ${((end - start) / iterations).toFixed(4)}ms`);
}

runBenchmark().catch(console.error);
