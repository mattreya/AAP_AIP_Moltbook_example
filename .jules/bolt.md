## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-03-07 - [Object Allocation Overhead in Tracing]
**Learning:** Frequent object allocations (trace objects, internal card mappings) and expensive ID generation (Math.random) in the `traceAction` hot path create measurable GC pressure and latency.
**Action:** Externalize and freeze static objects (empty arrays, headers), pre-calculate internal protocol structures in constructors, and use session-prefixed counters for fast, unique ID generation.
