## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-03-25 - [Frozen Object Performance Degraded in External Library]
**Learning:** Using `Object.freeze()` on the `internalCard` object passed to the external `verifyTrace` function significantly degraded performance (~30-40% slower) in this environment, likely due to how the library's internal validation logic interacts with immutable objects in the V8 engine.
**Action:** Avoid freezing large configuration objects that are passed to third-party validation libraries unless micro-benchmarks confirm a benefit. Continue using frozen constants for simple, internally managed arrays and headers.
