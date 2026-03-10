import { AapClient } from './bot.js';
import fs from 'fs/promises';
import { performance } from 'perf_hooks';

async function runBenchmark() {
  const cardContent = await fs.readFile('./config/alignment-card.json', 'utf-8');
  const alignmentCard = JSON.parse(cardContent);
  const client = new AapClient(alignmentCard);

  const iterations = 1000000;
  console.log(`Running benchmark with ${iterations} iterations...`);

  const start = performance.now();
  for (let i = 0; i < iterations; i++) {
    await client.traceAction({
      action_type: 'post-message-to-moltbook',
      input_data: { user: 'test', content: 'test' },
      description: 'test description',
      async action_function() {
        return { success: true };
      }
    });
  }
  const end = performance.now();

  console.log(`Average time per traceAction: ${(end - start) / iterations}ms`);
  console.log(`Total time: ${end - start}ms`);
}

runBenchmark().catch(console.error);
