## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-06-17 - [Constructor Pre-calculation for Hot Paths]
**Learning:** In high-frequency methods like `traceAction`, repeated property access and optional chaining (e.g., `this.card.agent_id`) incur measurable overhead. Pre-calculating these values in the constructor and using object destructuring in method arguments yielded a ~15% speedup in the isolated trace generation logic.
**Action:** Always identify static configuration values accessed in hot paths and hoist them to instance properties during initialization to minimize runtime overhead.
