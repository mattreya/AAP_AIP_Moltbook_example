## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-04-10 - [Allocation Optimization in Hot Paths]
**Learning:** Micro-benchmarks confirmed that constant-time operations like trace generation and API interaction are significantly impacted by object allocation overhead. Freezing common headers and pre-calculating alignment values in the constructor provided a ~36% reduction in header allocation overhead and a ~4% gain in the `traceAction` hot path.
**Action:** Always externalize and freeze static object structures (headers, empty arrays) and use constructors to pre-calculate values derived from static configuration.
