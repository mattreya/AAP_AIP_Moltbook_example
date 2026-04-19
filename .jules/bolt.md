## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-04-19 - [Selective Object Freezing and Schema Constraints]
**Learning:** While freezing static data (headers, empty arrays) reduces allocation overhead, micro-benchmarks revealed that `new Date().toISOString()` is the primary bottleneck in the `traceAction` path (~1s per 1M calls). However, replacing it with `Date.now()` was rejected to maintain string-based schema compatibility. Additionally, freezing root structures passed to `@mnemom/agent-alignment-protocol`'s `verifyTrace` can cause significant performance regressions (30-40% hit); freezing only static sub-components is the optimal middle ground.
**Action:** Prioritize externalizing and freezing static sub-structures (upholds, headers, empty arrays) while keeping root trace objects as plain, non-frozen objects to avoid library-level performance penalties.
