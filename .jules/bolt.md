## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-03-06 - [Trace Object Allocation Bottleneck]
**Learning:** High-frequency paths like 'traceAction' and 'interactWithMoltbook' can be bottlenecked by repeated object allocations (headers, empty arrays, internal card structures). Pre-calculating and freezing these structures in the constructor, and replacing Math.random() with a session-prefixed counter for ID generation, provides a measurable speed boost.
**Action:** Always look for static configuration or structural objects in hot paths that can be externalized, pre-calculated, or frozen to optimize memory pressure and execution speed.
