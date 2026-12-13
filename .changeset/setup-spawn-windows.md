---
"@shopify/hydrogen": patch
---

`hydrogen setup` now starts the package manager through `cross-spawn`. On Windows, `npm`, `pnpm`, and `yarn` are `.cmd` shims that `node:child_process` cannot spawn without a shell, so the install step failed with `spawn npm ENOENT`.
