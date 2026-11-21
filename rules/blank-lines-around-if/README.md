# `slopguard/blank-lines-around-if`

Requires a blank line before an `if` that follows another statement and after the full `if`/`else` when another statement follows. This applies in blocks, `switch` cases, and at the top level of a file. A blank line before an attached comment also counts.

## Allowed

```js
function run(ready) {
  if (ready) {
    prepare();
  }

  execute();

  if (ready) {
    complete();
  } else {
    cancel();
  }
}
```

## Reports an error

```js
function run(ready) {
  prepare();
  if (ready) {
    execute();
  }
  complete();
}
```

## Autofix

Run ESLint or Oxlint with `--fix` to insert missing blank lines. The fix preserves comments, indentation, and line endings. Compact statements and gaps with line-specific directives may need manual editing.

## Disable the rule

To allow an `if` without blank lines, place the comment immediately above the line with the `if` statement. The comment applies only to the following line.

### ESLint

```js
function run(ready) {
  prepare();
  // eslint-disable-next-line slopguard/blank-lines-around-if
  if (ready) {
    execute();
  }
  complete();
}
```

### Oxlint

```js
function run(ready) {
  prepare();
  // oxlint-disable-next-line slopguard/blank-lines-around-if
  if (ready) {
    execute();
  }
  complete();
}
```

### Entire project

To disable the rule for a project, set `"slopguard/blank-lines-around-if": "off"` under `rules` in its lint config.
