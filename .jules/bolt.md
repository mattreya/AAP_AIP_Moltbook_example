## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-04-13 - [Over-Freezing Overhead]
**Learning:** While immutability is generally good for performance, freezing the root objects (`internalCard` or `trace`) passed to the `@mnemom/agent-alignment-protocol`'s `verifyTrace` function causes a significant (30-40%) performance degradation. However, freezing their static sub-components (like `values.declared`) in the constructor provides a measurable speed boost by avoiding repeated allocations and ensuring reference stability.
**Action:** Pre-calculate and freeze static metadata sub-arrays in the constructor, but keep the root objects as plain objects for compatibility with the library's internal logic.
