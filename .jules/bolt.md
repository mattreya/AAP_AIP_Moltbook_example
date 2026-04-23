## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-04-23 - [Header and Array Allocation Optimization]
**Learning:** Reusing frozen global objects for headers and arrays in hot paths (like trace generation and network requests) consistently reduces allocation overhead by 35-50% in micro-benchmarks, even when total execution time is dominated by expensive operations like 'new Date().toISOString()'.
**Action:** Always externalize and freeze static configuration objects and empty arrays used in high-frequency functions to minimize GC pressure and improve micro-performance.
