## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-04-27 - [Immutable Allocation Optimization]
**Learning:** In high-frequency paths like `traceAction`, repeatedly allocating small objects (headers, empty arrays) and deep-cloning configuration data creates unnecessary GC pressure. However, directly freezing input objects can cause side effects for callers.
**Action:** Pre-calculate and freeze shallow copies of configuration sub-arrays in the constructor. Use module-level frozen constants for static structures like API headers. This reduces allocation overhead while maintaining safety.
