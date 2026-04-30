## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-04-30 - [Partial Object Freezing for Performance]
**Learning:** Freezing the root `internalCard` or `trace` objects passed to `@mnemom/agent-alignment-protocol`'s `verifyTrace` causes a significant performance hit (~30-40%). However, freezing static sub-arrays (like `upholds` or `bounded_actions`) in the constructor is safe and reduces allocation overhead in the hot `traceAction` path.
**Action:** Always prefer freezing static sub-components of tracing objects while keeping the root object as a plain, non-frozen object for optimal library performance.
