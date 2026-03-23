## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-03-23 - [Trace ID Performance and Object Reuse]
**Learning:** `Math.random().toString(36)` is significantly slower than incrementing a counter with a session prefix for ID generation. Reusing frozen module-level constants for empty arrays and shared headers avoids repeated object allocations in hot paths like `traceAction`.
**Action:** Use session-prefixed counters for high-frequency ID generation and externalize shared static objects as frozen constants.
