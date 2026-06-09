## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-06-09 - [Constructor Pre-calculation Optimization]
**Learning:** Pre-calculating alignment data (agentId, upholds) in the AapClient constructor reduced per-call overhead of traceAction by ~2-5%. In high-frequency paths, avoiding repeated property access and array creation significantly improves efficiency.
**Action:** Always look for opportunities to hoist static or semi-static property lookups to initialization phases (like constructors) when those properties are used in hot paths.
