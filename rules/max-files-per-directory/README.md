# `slopguard/max-files-per-directory`

Limits the directory containing a linted file to eight JavaScript and TypeScript files by default. It counts direct regular files ending in `.js`, `.jsx`, `.mjs`, `.cjs`, `.ts`, `.tsx`, `.mts`, or `.cts`. That includes hidden files, tooling configs, and files ignored by the linter when they have one of those extensions. Subdirectories have their own limit. Each linted file in a directory over the limit gets a report.

Set `"slopguard/max-files-per-directory": ["error", { "max": 12 }]` under `rules` to use a different limit. If you use ESLint's `--cache`, run without it to recheck files when their siblings are added or removed.

## Allowed

```text
src/
  index.js
  create.js
  read.js
  update.js
  remove.js
  validate.js
  format.js
  oxlint.config.ts
  README.md
  package.json
  tsconfig.json
  logo.svg
  adapters/
    json.js
```

## Reports an error

```text
src/
  index.js
  create.js
  read.js
  update.js
  remove.js
  validate.js
  format.js
  oxlint.config.ts
  validate.test.ts
  README.md
  package.json
```

## Disable the rule

Place the applicable comment at the top of the file to suppress its report.

### ESLint

```js
/* eslint-disable slopguard/max-files-per-directory */
```

### Oxlint

```js
/* oxlint-disable slopguard/max-files-per-directory */
```

### Entire project

Set `"slopguard/max-files-per-directory": "off"` under `rules` in the lint config.
