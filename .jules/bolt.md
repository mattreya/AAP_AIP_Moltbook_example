## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-03-24 - [Frozen Object Performance Paradox]
**Learning:** Benchmarking revealed that while freezing simple constants like `EMPTY_ARRAY` or `MOLTBOOK_HEADERS` improved performance, calling `Object.freeze` on complex configuration objects like `internalCard` before passing them to `verifyTrace` caused a ~30-40% performance degradation. This suggests that the overhead of maintaining frozen state in large objects can outweigh the benefits of engine-level optimizations in certain validation logic.
**Action:** Always micro-benchmark before and after applying `Object.freeze` to non-trivial data structures, and prioritize pre-calculating values over freezing them if the validation engine is not optimized for immutable objects.
