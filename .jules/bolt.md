## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-05-16 - [Constructor Pre-calculation & Freezing]
**Learning:** In high-frequency trace generation loops, repeated array allocations and fallback logic (`|| []`) in `traceAction` create significant GC pressure. Pre-calculating and freezing normalized alignment data in the constructor improved `traceAction` performance by ~3-6% even with library overhead.
**Action:** Hoist configuration normalization and fallback logic to the constructor and use frozen constants for static structures like API headers.
