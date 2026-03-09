## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-03-09 - [Hot Path Micro-optimizations]
**Learning:** Replacing `Math.random().toString(36)` with a session-prefixed counter in high-frequency ID generation (like tracing) provides a ~4x performance gain. Additionally, freezing pre-calculated configuration objects prevents repeated allocations and garbage collection pressure in the execution loop.
**Action:** Use `Object.freeze` for static headers and pre-mapped alignment data, and prefer counters for internal session IDs.
