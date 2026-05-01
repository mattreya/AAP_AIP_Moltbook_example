## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-05-01 - [Selective Object Freezing for AAP]
**Learning:** While 'Object.freeze' reduces allocation overhead for static data, freezing the root objects (like 'trace' or 'internalCard') passed to the '@mnemom/agent-alignment-protocol' library's 'verifyTrace' function can cause a 30-40% performance degradation in validation logic.
**Action:** Only freeze static sub-components (e.g., 'upholds' array, API headers) and module-level constants. Keep root structures as plain objects to ensure optimal performance during protocol verification.
