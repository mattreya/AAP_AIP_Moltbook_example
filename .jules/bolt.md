## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-04-16 - [Frozen Constant Performance]
**Learning:** Micro-benchmarking confirms that reusing a frozen global header object reduces allocation overhead by ~60% (from ~6ms to ~2ms per 1M iterations) compared to local object creation. However, in the context of the Agent Alignment Protocol library, freezing the *entire* trace object can actually cause a performance hit if the library uses property injection or other non-optimizable patterns on frozen objects.
**Action:** Pre-calculate and freeze static sub-components (like `upholds` and `MOLTBOOK_HEADERS`) but keep the root trace and internal card objects as plain objects for maximum compatibility and performance with external protocol validators.
