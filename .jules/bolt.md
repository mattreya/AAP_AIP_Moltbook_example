## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-03-28 - [Trace Generation Bottlenecks]
**Learning:** `new Date().toISOString()` and `Math.random().toString(36)` are surprisingly expensive in hot paths. Replacing them with `Date.now()` and a session-prefixed counter reduced trace object creation overhead by ~80% while maintaining AAP compatibility.
**Action:** Favor primitive timestamp retrieval and counter-based ID generation for telemetry or tracing where high-frequency execution is expected.
