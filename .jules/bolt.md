## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-03-05 - [Tracing ID Generation Bottleneck]
**Learning:** Generating trace IDs using `Math.random().toString(36).slice(2, 11)` inside the hot path of `traceAction` introduces significant overhead (~5x slower than a counter-based approach) and unnecessary garbage collection.
**Action:** Use a session-prefixed counter (e.g., `tr-u007p-1`) for trace IDs. This preserves uniqueness within the session while dramatically improving throughput of the alignment tracing loop.
