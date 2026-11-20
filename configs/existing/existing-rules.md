# Existing lint rules

These rules are enabled by the `existing` and `combined` presets for ESLint and Oxlint.

| Rule | Setting | What it enforces |
| --- | --- | --- |
| [`@stylistic/no-multiple-empty-lines`](https://eslint.style/rules/no-multiple-empty-lines) | `["error", { "max": 1, "maxEOF": 0 }]` | Limits runs of blank lines to one and forbids blank lines at the end of the file. A final newline is allowed. |
| [`@stylistic/no-trailing-spaces`](https://eslint.style/rules/no-trailing-spaces) | `"error"` | Disallows trailing whitespace on all lines, including whitespace-only lines. |
| [`@stylistic/semi`](https://eslint.style/rules/semi) | `["error", "always"]` | Requires semicolons at the end of statements. |
