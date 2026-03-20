## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-03-20 - [Unexpected Freezing Overhead]
**Learning:** Benchmarking revealed that while `Object.freeze` on small constants (like headers or empty arrays) improves performance by avoiding allocations, applying it to complex input objects passed to external functions (like `verifyTrace`) can unexpectedly degrade performance by ~30-40%.
**Action:** Use frozen constants for module-level structures and pre-calculate stable values in constructors, but avoid deep-freezing complex objects that are frequently read by external validation logic.
