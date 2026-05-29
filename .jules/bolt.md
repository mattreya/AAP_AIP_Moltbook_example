## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-05-29 - [Deep Freezing Performance Impact]
**Learning:** In V8, passing deeply frozen objects (e.g. `internalCard` with frozen sub-arrays) to a library function like `verifyTrace` can sometimes cause a performance regression compared to passing regular objects, even if the total allocation count is lower. Benchmarking showed a ~19% regression when freezing all sub-properties of the alignment card.
**Action:** Use freezing judiciously. Pre-calculating properties and hoisting constants still provides a cleaner architecture and avoids redundant allocations, but always verify with a side-by-side comparison benchmark against the original implementation.
