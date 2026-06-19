## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-06-19 - [Data Format Contracts vs. Micro-optimizations]
**Learning:** While 'Date.now()' is ~15x faster than 'new Date().toISOString()' and 'crypto.randomUUID()' is ~2x faster than custom 'Math.random()' logic, these changes can break existing data format contracts (e.g., downstream consumers expecting ISO 8601 strings or specific ID lengths). The risk of breaking downstream systems often outweighs the micro-performance gains in these non-bottleneck paths.
**Action:** Always verify data format requirements and downstream schema compatibility before changing timestamp or ID generation logic. Stick to property caching and destructuring for safe, non-breaking performance wins.
