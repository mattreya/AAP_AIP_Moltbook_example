## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-04-07 - [Object Allocation Overhead]
**Learning:** Pre-calculating and freezing static component arrays (e.g., `upholds`) in the constructor and using module-level frozen constants for headers and empty arrays reduced `traceAction` overhead by ~7.5% (from 3.38s to 3.13s for 1M iterations).
**Action:** Always identify static data in hot paths and hoist/freeze it to minimize per-call allocation and GC pressure.
