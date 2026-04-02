## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-04-02 - [Immutable Overhead in verifyTrace]
**Learning:** Benchmarking revealed that using `Object.freeze` on the `internalCard` object passed to the `@mnemom/agent-alignment-protocol`'s `verifyTrace` function significantly degraded performance (~30-40% slower), despite typical expectations that frozen objects might be faster for read-heavy operations in some engines.
**Action:** Avoid freezing objects that are passed directly into third-party validation libraries like AAP unless the library specifically benefits from it. Maintain performance via shallow copies or pre-calculated constructor-level properties instead.

## 2026-04-02 - [ISO String vs. Date.now() Performance]
**Learning:** `new Date().toISOString()` is a major bottleneck in high-throughput tracing, being ~15x slower than `Date.now()`. However, changing this field in an established protocol/schema is a breaking change for downstream consumers expecting string timestamps.
**Action:** Always verify schema requirements before optimizing timestamps. If schema compatibility is required, consider caching or pre-formatting the date prefix if granularity allows, rather than changing the data type.
