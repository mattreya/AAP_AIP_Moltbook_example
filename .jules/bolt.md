## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-04-05 - [Trace ID and Header Object Allocation Overhead]
**Learning:** Frequent object allocation and `Math.random()` calls in the `traceAction` hot path significantly impact performance. Switching to session-prefixed counter-based IDs and utilizing module-level frozen constants for static structures (like headers and empty arrays) reduces execution time by ~25-65% in micro-benchmarks.
**Action:** Always prefer pre-calculating and freezing static data in the constructor or module level for objects created in high-frequency paths. Use `idPrefix + counter` for deterministic, collision-resistant, and high-performance ID generation within a session.
