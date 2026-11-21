# `slopguard/blank-lines-between-declarations`

Requires a blank line between adjacent function declarations, TypeScript type aliases and interfaces, and `const` declarations. This includes exported declarations and TypeScript function signatures. The rule skips `const` declarations inside functions, including those in nested blocks. A blank line before an attached comment also counts.

## Allowed

```ts
export type Dimensions = { width: number; height: number };

const scale = 2;

export function area(dimensions: Dimensions) {
  const width = dimensions.width * scale;
  const height = dimensions.height * scale;

  return width * height;
}
```

## Reports an error

```ts
export type Dimensions = { width: number; height: number };
const scale = 2;
export function area(dimensions: Dimensions) {
  return dimensions.width * dimensions.height * scale ** 2;
}
```

## Autofix

Run ESLint or Oxlint with `--fix` to insert missing blank lines. The fix preserves comments, indentation, and line endings. Compact statements and gaps with line-specific directives may need manual editing.

## Disable the rule

To allow adjacent declarations without a blank line, place the comment immediately above the second declaration. The comment applies only to the following line.

### ESLint

```js
const scale = 2;
// eslint-disable-next-line slopguard/blank-lines-between-declarations
function multiply(value) {
  return value * scale;
}
```

### Oxlint

```js
const scale = 2;
// oxlint-disable-next-line slopguard/blank-lines-between-declarations
function multiply(value) {
  return value * scale;
}
```

### Entire project

To disable the rule for a project, set `"slopguard/blank-lines-between-declarations": "off"` under `rules` in its lint config.
