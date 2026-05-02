## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-05-02 - [JIT Warmup and Micro-benchmark Noise]
**Learning:** Micro-benchmarks in Node.js are highly sensitive to V8 JIT warmup and process-level noise. Initial runs may show ~30% improvement, while subsequent runs within the same process can narrow the gap as the engine optimizes the "cold" path.
**Action:** Use fresh processes for benchmarking or ensure sufficient warmup iterations for both paths to measure steady-state performance. Focus on reducing allocations in hot paths (like trace generation) to ensure long-term efficiency regardless of JIT state.
