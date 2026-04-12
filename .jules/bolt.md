## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-04-12 - [Frozen Object Performance Impact with verifyTrace]
**Learning:** Passing frozen root objects (like the entire 'trace' or 'internalCard') to the '@mnemom/agent-alignment-protocol' 'verifyTrace' function causes a ~30-40% performance degradation. However, freezing static sub-structures (like 'upholds' or 'MOLTBOOK_HEADERS') in the constructor is safe and provides measurable micro-benchmark gains by reducing per-call object allocation.
**Action:** Always pre-calculate and freeze static components of trace objects in the class constructor, but keep the root trace and card objects as plain, non-frozen objects before passing them to the alignment protocol library.
