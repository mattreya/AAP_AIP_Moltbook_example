## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-04-04 - [Performance: traceAction Overhead]
**Learning:** Micro-benchmarking identified `new Date().toISOString()` as the primary bottleneck in the `traceAction` hot path (~1.4s per 1M calls), while `Math.random()` based ID generation was a secondary bottleneck (~350ms per 1M). While the ISO string is mandatory for schema compatibility, ID generation and object allocation (headers, arrays) can be significantly optimized.
**Action:** Implement session-prefixed counter-based IDs (reduces generation time by ~70%) and use frozen module-level constants for static structures like headers and empty arrays to minimize garbage collection and allocation overhead.
