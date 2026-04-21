## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-04-21 - [Unexpected Slowdown with Frozen Root Objects]
**Learning:** Freezing the root `trace` or `internalCard` objects before passing them to `verifyTrace` in the `@mnemom/agent-alignment-protocol` library caused a ~25% performance degradation in micro-benchmarks. The library likely incurs overhead when interacting with frozen objects.
**Action:** Limit `Object.freeze` to static sub-arrays and configuration constants (e.g., headers, policy arrays) during constructor initialization, while keeping the root objects passed to external validation libraries as plain objects.
