## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-03-29 - [Date.now() Performance and Trace Compatibility]
**Learning:** `new Date().toISOString()` is a significant bottleneck in the `traceAction` hot path (~336ms vs ~7ms for 100k calls). The Agent Alignment Protocol's `verifyTrace` successfully handles numeric timestamps (Unix epoch), allowing for a major speedup without breaking verification.
**Action:** Use `Date.now()` for timestamps in high-frequency trace objects to reduce overhead while maintaining protocol compliance.
