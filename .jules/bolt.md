## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-04-20 - [Constructor Pre-calculation & Frozen Objects]
**Learning:** Reusing a frozen global header object and pre-calculating alignment sub-arrays in the constructor significantly reduces allocation overhead in high-frequency execution paths like `traceAction`. In Node v22.22.1, this optimization reduced overhead from ~10ms to ~2.5ms per 1,000,000 iterations for object creation.
**Action:** Prioritize shifting data transformation and validation logic to the constructor or module level. Use `Object.freeze` for static configuration and empty arrays to minimize garbage collection pressure.
