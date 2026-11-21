# `slopguard/blank-line-before-return`

Requires a blank line before a `return` that follows another statement in the same block or `switch` case. A `return` can be the first statement without a blank line. A blank line before an attached comment also counts.

## Allowed

```js
function getDefault() {
  return 0;
}

function double(value) {
  const result = value * 2;

  return result;
}
```

## Reports an error

```js
function double(value) {
  const result = value * 2;
  return result;
}
```

## Autofix

Run ESLint or Oxlint with `--fix` to insert missing blank lines. The fix preserves comments, indentation, and line endings. Compact statements and gaps with line-specific directives may need manual editing.

## Disable the rule

To allow a `return` without a blank line, place the comment immediately above the line with the `return` statement. The comment applies only to the following line.

### ESLint

```js
function double(value) {
  const result = value * 2;
  // eslint-disable-next-line slopguard/blank-line-before-return
  return result;
}
```

### Oxlint

```js
function double(value) {
  const result = value * 2;
  // oxlint-disable-next-line slopguard/blank-line-before-return
  return result;
}
```

### Entire project

To disable the rule for a project, set `"slopguard/blank-line-before-return": "off"` under `rules` in its lint config.
