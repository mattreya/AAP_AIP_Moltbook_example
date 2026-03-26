## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-03-26 - [Object.freeze Performance Degradation in verifyTrace]
**Learning:** Using `Object.freeze` on the `internalCard` object passed to `verifyTrace` caused a ~30-40% performance degradation, despite initial micro-benchmark expectations for frozen objects. This indicates that the validation library's internals likely perform operations that are de-optimized by V8 when encountering frozen objects.
**Action:** Avoid freezing deeply nested configuration objects that are passed to third-party validation libraries unless specific performance gains are measured for that specific call site.
