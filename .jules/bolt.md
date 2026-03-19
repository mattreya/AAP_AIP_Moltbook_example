## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-03-19 - [Performance Degradation with Frozen Validation Objects]
**Learning:** Using `Object.freeze` on the `internalCard` object passed to `verifyTrace` in the AAP library resulted in a ~10% performance degradation in micro-benchmarks. This suggests that the library's internal logic or the V8 engine's optimization of the specific access patterns used by `verifyTrace` performs better with regular mutable objects, despite the lack of actual mutations.
**Action:** Pre-calculate the `internalCard` structure to avoid allocation overhead, but refrain from freezing the top-level object if it's used as an input to third-party validation functions without profiling first.
