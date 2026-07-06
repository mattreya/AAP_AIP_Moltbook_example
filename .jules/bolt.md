## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-07-06 - [Micro-optimization Masking]
**Learning:** In high-frequency paths like `AapClient.traceAction`, the performance gains from micro-optimizations (e.g., property caching, destructuring) can be heavily masked by expensive operations such as `new Date().toISOString()` and external library calls like `verifyTrace`.
**Action:** When benchmarking hot paths, isolate the logic from environmental overhead to accurately measure the impact of specific code changes, but always verify in the full context to understand the real-world benefit.
