## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-07-02 - [Micro-optimization and Library Overhead]
**Learning:** In high-frequency paths like `traceAction`, caching deep properties in the constructor and using destructuring provides a measurable ~5% overall performance gain in Node.js v22.22.1, even when dominated by external library calls like `verifyTrace`. However, hoisting object literals for headers resulted in a performance regression compared to inline literals.
**Action:** Prioritize constructor pre-calculation for immutable configuration data; always benchmark "standard" hoisting optimizations as they may be slower in modern V8 environments.
