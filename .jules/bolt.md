## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-04-03 - [Unexpected Overhead from Frozen Objects]
**Learning:** While `Object.freeze` is generally good for performance by avoiding re-allocation and hinting to the JIT, passing frozen arrays/objects to external validation libraries like `@mnemom/agent-alignment-protocol`'s `verifyTrace` can sometimes degrade performance (~5-10% slower in this environment).
**Action:** Use frozen constants for module-level static data (like headers), but avoid freezing internal state objects that are frequently read by complex validation logic until confirmed by micro-benchmarking.
