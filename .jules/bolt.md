## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-05-29 - [Optimization Impact of Over-Freezing]
**Learning:** While Object.freeze is excellent for static constants like HTTP headers, applying it to dynamic sub-properties (like `upholds` arrays) that are later passed into third-party library functions (e.g., `verifyTrace`) can cause significant performance regressions (~20-40%) depending on the environment and library implementation.
**Action:** Use Object.freeze for top-level hoisted constants. For instance-level pre-calculations intended for library consumption, store the raw values to maintain maximum performance while still avoiding redundant property lookups.
