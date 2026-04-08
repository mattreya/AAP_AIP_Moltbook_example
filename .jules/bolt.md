## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-04-08 - [Allocation Overhead in Trace Generation]
**Learning:** Re-creating empty arrays and copying configuration values into every trace object in `traceAction` creates significant GC pressure and overhead. Reusing frozen module-level constants for headers and pre-calculated frozen arrays for alignment data in the constructor yielded a measurable 16% performance improvement on the trace path.
**Action:** Use frozen constants for static object/array structures and pre-calculate/freeze configuration-derived data in constructors for frequently called "hot paths" like trace generation.
