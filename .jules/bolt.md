## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-03-31 - [Object.freeze Performance Regression]
**Learning:** Using `Object.freeze()` on the `internalCard` object passed to the `@mnemom/agent-alignment-protocol`'s `verifyTrace` function significantly degraded performance (~30-40% slower) in this environment, likely due to how the library or Node.js engine handles frozen objects during property access and validation.
**Action:** Avoid freezing the `internalCard` passed to `verifyTrace`, but continue using frozen constants for static module-level data like `EMPTY_ARRAY` and `MOLTBOOK_HEADERS`.
