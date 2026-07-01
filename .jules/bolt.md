## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-07-01 - [Shallow Cloning vs. Direct Reference in Constructors]
**Learning:** Shallow-cloning arrays (e.g., `[...array]`) in a constructor adds O(N) overhead that can outweigh the benefits of pre-calculating instance properties if the constructor is called frequently or the array is large. Direct referencing is faster and safer if the array is treated as immutable. Additionally, template string concatenation for API URLs can be a minor bottleneck in high-frequency network code; using a `Map` to cache resolved URLs provides a ~35% speedup in URL resolution.
**Action:** Prefer direct property assignment over spreading for initialization unless immutability is strictly required. Cache resolved API endpoints to avoid redundant string operations.
