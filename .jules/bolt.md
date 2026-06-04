## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-06-04 - [Performance Bottlenecks in Trace Generation]
**Learning:** Micro-optimizations like hoisting frozen constants and pre-calculating constructor properties can significantly reduce iteration time in high-frequency paths (like `traceAction`), even if the overall application performance is dominated by external library calls.
**Action:** Prioritize pre-calculation of static properties in constructors and hoist configuration objects to minimize allocation pressure in hot paths.
