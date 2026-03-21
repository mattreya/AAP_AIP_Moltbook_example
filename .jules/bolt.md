## 2026-02-17 - [Library Dependency Mismatch]
**Learning:** The `@mnemom/agent-alignment-protocol` package (v0.1.8) does not export the `AapClient` class expected by `bot.js`, resulting in a `SyntaxError`. This suggests a mismatch between the prototype bot and the library version.
**Action:** Implement a minimal, high-performance `AapClient` locally that correctly maps the local alignment card format and ensures `verifyTrace` is called before action execution to preserve alignment safety.

## 2026-03-21 - [Unexpected Object.freeze Overhead]
**Learning:** While `Object.freeze` can improve performance for shared constant structures, applying it to the `internalCard` object passed to the `@mnemom/agent-alignment-protocol`'s `verifyTrace` function resulted in a ~30-40% performance degradation. This suggests that the validation logic may benefit from accessing mutable objects or that the overhead of checking freeze status outweighs the benefits in that specific hot path.
**Action:** Avoid freezing complex objects used as inputs to third-party validation libraries without benchmarking first.

## 2026-03-21 - [Environment Pollution from pnpm install]
**Learning:** In this environment, running `pnpm install` can automatically stage `node_modules` content and lockfiles in the git index. This can lead to massive repository pollution in pull requests.
**Action:** Always run `git status` after dependency management tasks and use `git restore --staged node_modules` (or equivalent) to ensure only intended source changes are committed.
