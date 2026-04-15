## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-04-15 - [Freezing Overhead in Libraries]
**Learning:** While freezing objects generally improves performance by reducing allocation, some libraries (like `@mnemom/agent-alignment-protocol`) may exhibit 30-40% performance degradation when processing frozen root objects.
**Action:** Only freeze static sub-structures and shared constants. Avoid freezing dynamic root objects (like `trace` or `internalCard`) that are passed directly into third-party validation functions.
