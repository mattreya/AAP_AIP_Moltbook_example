## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-05-15 - [Library Performance Sensitivity to Immutability]
**Learning:** The `verifyTrace` function from `@mnemom/agent-alignment-protocol` (v0.1.8) performs significantly better (\~15-20% faster) when the `internalCard` structure and its sub-arrays are plain, non-frozen objects.
**Action:** Use pre-calculation to avoid repeated property access and default logic, but keep the internal alignment structures as plain objects/arrays to maintain optimal library performance.
