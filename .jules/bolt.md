## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-02-17 - [Unexpected Performance Degradation with Object.freeze]
**Learning:** Applying `Object.freeze` to the `internalCard` object passed to the `verifyTrace` function in `@mnemom/agent-alignment-protocol` resulted in a ~30-40% performance degradation. While freezing often helps engine optimization, in this specific library context, it likely interfered with internal property access patterns or forced de-optimization.
**Action:** Always benchmark `Object.freeze` on complex objects passed to third-party libraries rather than assuming it will be a win.
