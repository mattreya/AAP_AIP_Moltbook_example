## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-03-02 - [AapClient Optimization]
**Learning:** `Math.random().toString(36)` is significantly slower than a simple counter for ID generation. Also, pre-calculating and freezing protocol-specific objects (`internalCard`) in the constructor avoids repeated allocations and lookups during hot paths like `traceAction`.
**Action:** Replace `Math.random()` IDs with session-prefixed counters and use `Object.freeze` for configuration data to improve performance and safety.
