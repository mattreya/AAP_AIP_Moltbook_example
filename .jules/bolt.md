## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-04-24 - [Micro-optimization vs. Schema Compatibility]
**Learning:** `new Date().toISOString()` is a significant performance bottleneck (~1s per 1M iterations), while `Date.now()` is ~15x faster. However, changing the timestamp from a string to a number would break compatibility with the Agent Alignment Protocol (AAP) trace schema.
**Action:** Prioritize schema compatibility over micro-benchmarks. Focus optimizations on reducing allocation overhead (e.g., pre-calculated frozen arrays) that do not alter the data structure.

## 2026-04-24 - [Frozen Objects and Library Performance]
**Learning:** While freezing sub-arrays in the alignment card improves allocation efficiency, freezing the root `internalCard` or `trace` objects passed to `@mnemom/agent-alignment-protocol`'s `verifyTrace` causes a 30-40% performance degradation in validation logic.
**Action:** Only freeze static configuration components and module-level constants; keep the root objects passed to external validation libraries as plain, non-frozen objects.
