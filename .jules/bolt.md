## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-05-24 - [AapClient Micro-optimizations]
**Learning:** Pre-calculating and freezing AapClient instance properties (sub-arrays and nested objects) in the constructor reduces allocation pressure and property lookup overhead in the high-frequency `traceAction` path. This yielded a ~25% latency reduction (~0.006ms down to ~0.0045ms) in micro-benchmarks.
**Action:** Always pre-calculate static alignment data during initialization when the same AapClient instance is reused for multiple actions.
