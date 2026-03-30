## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-03-30 - [Tracing Overhead Optimization]
**Learning:** Micro-benchmarking identified `new Date().toISOString()` and repeated `Math.random()` calls in the `traceAction` hot path as significant bottlenecks, contributing ~1ms of overhead per 1,000 calls.
**Action:** Replace ISO strings with `Date.now()` and use a session-prefixed counter for unique ID generation to reduce CPU cycles and memory allocation during tracing.
