# `slopguard/max-files-per-directory`

Limits the directory containing a linted file to eight files by default. It counts direct regular files of any extension, including hidden files and files ignored by the linter. Subdirectories have their own limit. Each linted file in a directory over the limit gets a report.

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
  README.md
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
