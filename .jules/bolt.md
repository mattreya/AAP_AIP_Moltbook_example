## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-05-25 - [High-Frequency Allocation Bottlenecks]
**Learning:** In high-frequency paths like `traceAction`, repeated object literals and property lookups (e.g., `card.values?.upholds || []`) contribute significantly to GC pressure and latency. Pre-calculating and freezing these structures in the constructor reduced benchmarked execution time by ~74%.
**Action:** Hoist static structures and pre-calculate instance-specific static data during initialization. Use `Object.freeze` to signal immutability to the engine.
