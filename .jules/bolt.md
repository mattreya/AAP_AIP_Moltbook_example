## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-04-06 - [Premature Micro-Optimization and API Contracts]
**Learning:** Replacing `Math.random()` with a session-prefixed counter for trace IDs provides a ~5x speedup in micro-benchmarks but is a "premature optimization" in an async I/O path. More importantly, it risks breaking downstream API contracts that expect a specific ID format or length.
**Action:** Prioritize optimizations that reduce allocations (like freezing constants) or improve reliability (like fetch timeouts) over micro-optimizations that alter data formats. Always verify the stability of ID formats.

## 2026-04-06 - [Protocol Verification Overhead with Frozen Objects]
**Learning:** While `Object.freeze()` is generally good for performance by avoiding re-allocations, passing a frozen root structure (like the entire `trace` or `internalCard`) to the `@mnemom/agent-alignment-protocol`'s `verifyTrace` function can cause a 30-40% performance degradation due to how the library handles validation.
**Action:** Pre-calculate and freeze static sub-components (like `upholds` arrays or network headers) in the constructor, but keep the root objects passed to external validation libraries as plain, unfrozen objects.
