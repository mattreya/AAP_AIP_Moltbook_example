## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-04-18 - [Partial Freezing for Protocol Validation]
**Learning:** Passing fully frozen root objects (like `trace` or `internalCard`) to the `@mnemom/agent-alignment-protocol`'s `verifyTrace` function can cause a significant performance regression (up to 30-40%) because the library's internal logic performs slower on frozen objects. However, freezing static sub-structures (like the alignment arrays) in the constructor reduces allocation overhead by ~10% without triggering the root-level penalty.
**Action:** Prioritize freezing static sub-components in the constructor rather than freezing root objects that are passed to external validation libraries.
