## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-05-06 - [Allocation Reduction in Trace Paths]
**Learning:** High-frequency tracing paths in `bot.js` were allocating new arrays and objects (headers, empty arrays) on every call. In Node v22, reusing a frozen global header object reduced overhead by ~44% (4.75ms down to 2.64ms for 1M iterations) compared to local object creation.
**Action:** Always externalize and freeze static objects/arrays that are used in hot paths like `traceAction` or API interaction loops. Use `Object.freeze([...(input || EMPTY_ARRAY)])` in constructors to ensure internal state is both optimized and immutable.
