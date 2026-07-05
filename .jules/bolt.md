## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-07-05 - [Impact Dilution in Hybrid Paths]
**Learning:** Micro-optimizations like property caching and argument destructuring can yield >50% speedup in isolated logic, but this impact is significantly diluted (down to ~5%) when the path includes expensive external library calls (e.g., `verifyTrace`) or string-heavy built-ins (e.g., `toISOString`).
**Action:** Always complement micro-benchmarks with full-path integration benchmarks to accurately assess the real-world value of an optimization.
