## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-05-30 - [Object.freeze Performance Hit]
**Learning:** Freezing root objects passed to the library's `verifyTrace` function caused a ~40% performance regression in this environment, likely due to how the library or the JS engine handles frozen objects in its internal validation logic.
**Action:** Avoid freezing the root `internalCard` object passed to `verifyTrace`; instead, pre-calculate its properties in the constructor and reuse the plain object to maintain performance gains.
