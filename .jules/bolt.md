## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-05-04 - [Performance degradation with frozen root objects in AAP]
**Learning:** Passing frozen root objects (like `trace` or `internalCard`) to the `@mnemom/agent-alignment-protocol`'s `verifyTrace` function causes a 30-40% performance regression in micro-benchmarks, likely due to how the library iterates or validates them. However, freezing static sub-properties (like the `upholds` or `bounded_actions` arrays) remains safe and provides significant allocation savings.
**Action:** Always keep the root trace and card objects as plain objects when calling `verifyTrace`, but pre-calculate and freeze their static component parts in the constructor to optimize the hot path.
