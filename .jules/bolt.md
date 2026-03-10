## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-03-10 - [Hot Path Allocation and ID Generation]
**Learning:** In the AapClient hot path (traceAction), repeated generation of IDs via `Math.random().toString(36)` and creation of object/array literals (like empty alternatives or headers) adds significant overhead and GC pressure. Benchmarking showed a ~4x speedup for ID generation by switching to a session-prefixed counter.
**Action:** Pre-calculate and freeze static alignment data and common headers during initialization. Replace random string generation with incrementing counters in high-frequency methods.
