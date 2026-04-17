## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-04-17 - [Strategic Freezing for Performance]
**Learning:** Freezing root objects (like `internalCard` or `trace`) that are passed to the `@mnemom/agent-alignment-protocol` library causes a 30-40% performance hit, likely due to how the library accesses properties on frozen objects. However, freezing sub-structures (like headers and alignment arrays) and reusing them provides significant allocation savings (~75% reduction for headers).
**Action:** Optimize hot paths by pre-calculating and freezing static sub-structures while keeping the root objects as plain mutable objects for optimal library compatibility.
