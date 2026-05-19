## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-05-19 - [Selective Freezing and Allocation Reduction]
**Learning:** Freezing the root object passed to library functions like `verifyTrace` can cause a significant performance regression (30-40% hit) due to de-optimizations in the library's internal checks. However, freezing static component parts (sub-arrays) in the constructor successfully reduces allocation pressure in hot paths like `traceAction`.
**Action:** Use a "selective freezing" strategy: pre-calculate and freeze immutable sub-properties in the constructor, but keep the root container as a plain, extensible object when it needs to be passed to external library functions.
