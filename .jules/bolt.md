## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-07-04 - [Micro-optimization vs. Library Overhead]
**Learning:** Micro-optimizations in trace generation (caching properties, destructuring) yielded a ~12% improvement in isolation, but only ~3-5% in the full execution path due to the dominant overhead of the `verifyTrace` library call.
**Action:** Always measure the full execution path to ensure micro-optimizations provide a meaningful end-to-end performance gain.
