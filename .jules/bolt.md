## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-06-08 - [Hot Path Property Access]
**Learning:** High-frequency tracing methods like `traceAction` suffer from measurable overhead due to redundant property lookups and default array allocations in every call. Pre-calculating static alignment data in the constructor yielded a ~5% performance gain in micro-benchmarks.
**Action:** Pre-calculate and cache static properties (like agent IDs and default arrays) in constructors when they are used in high-frequency paths to minimize lookup overhead.
