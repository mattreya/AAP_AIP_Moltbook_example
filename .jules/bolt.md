## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-05-03 - [Micro-optimization: Allocation Bottlenecks]
**Learning:** In hot paths like `traceAction`, repeated allocation of identical objects (like headers or empty arrays) and re-calculating alignment sub-arrays contributes measurable overhead. Freezing shared constants and pre-calculating state in the constructor significantly reduces GC pressure.
**Action:** Always identify static or repetitive structures in core logic and externalize them as frozen module-level constants or pre-calculated instance properties.
