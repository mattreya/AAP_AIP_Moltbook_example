## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-05-13 - [Overhead of Frozen Root Objects in verifyTrace]
**Learning:** Freezing the root `trace` or `internalCard` objects before passing them to the `@mnemom/agent-alignment-protocol`'s `verifyTrace` function can cause a significant performance degradation (30-40%) due to how the library traverses these objects.
**Action:** Only freeze static sub-components (like arrays of values or actions) in the constructor, and keep the root objects as plain, non-frozen objects when passing them to the library.
