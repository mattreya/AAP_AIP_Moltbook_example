## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-05-17 - [AapClient Constructor Pre-calculation]
**Learning:** Pre-calculating and freezing alignment data (declared values, permissible/forbidden actions) in the `AapClient` constructor significantly reduces per-call allocation overhead in `traceAction` without affecting `verifyTrace` performance, as long as the root `internalCard` object remains a plain object.
**Action:** Always pre-calculate and freeze immutable configuration sub-structures in class constructors to optimize hot path execution.
