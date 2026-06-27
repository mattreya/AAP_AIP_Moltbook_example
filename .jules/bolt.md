## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-06-27 - [Micro-optimization Mitigation by Library Overhead]
**Learning:** While micro-optimizations like property caching and argument destructuring in `traceAction` can achieve ~15-63% speedup in isolated trace generation, the overall application performance improvement is limited to ~5% due to the high computational overhead of the `verifyTrace` library call.
**Action:** Prioritize optimizations in "hot paths" but always measure the full execution flow to understand the real-world impact when heavy external dependencies are involved.
