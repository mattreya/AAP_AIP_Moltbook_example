## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-06-07 - [Header Strategy & Constructor Pre-calculation]
**Learning:** In Node.js v22.22.1, inline object literals for headers are significantly faster (~10x) than frozen constants. However, pre-calculating instance properties in the constructor and using object destructuring in high-frequency methods like `traceAction` consistently improves performance by ~2-10% without regressions.
**Action:** Favor inline literals for small, short-lived objects like headers. Use constructor pre-calculation and destructuring to optimize hot paths in classes.
