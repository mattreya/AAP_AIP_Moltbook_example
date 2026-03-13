## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-03-13 - [Protocol Object Freezing]
**Learning:** Pre-calculating and using `Object.freeze` on protocol-specific objects like `internalCard` and the `upholds` list in the `AapClient` constructor significantly reduces allocation overhead in the `traceAction` hot path. This is especially effective when combined with a session-prefixed counter for trace IDs, which avoids the overhead of repeated `Math.random().toString(36)` calls.
**Action:** Always freeze configuration data and static arrays that are passed into protocol verification functions to improve execution speed and ensure immutability.
