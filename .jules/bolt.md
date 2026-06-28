## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-06-28 - [Optimizing for Benchmarking with ESM Guards]
**Learning:** In ESM-based Node.js projects, wrapping side-effect-heavy entry points (like `main()`) in an execution guard (`import.meta.url` check) allows internal classes to be exported and imported into benchmark scripts without triggering the full application lifecycle.
**Action:** Use `path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))` to gate execution in `bot.js`, facilitating isolated performance testing of the `AapClient` class.
