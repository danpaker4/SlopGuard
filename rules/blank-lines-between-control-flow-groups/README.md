# `slopguard/blank-lines-between-control-flow-groups`

Requires a blank line when a group of variable declarations meets a group of standalone expressions, such as function calls, assignments, or `await` statements. Loops, `switch`, `throw`, and `try` statements also need a blank line between them and neighboring statements. A blank line before an attached comment counts.

This applies to sibling statements in blocks, `switch` cases, and at the top level of a file. The [blank lines around `if` rule](../blank-lines-around-if/README.md) and the [blank line before `return` rule](../blank-line-before-return/README.md) cover those statements.

## Reports an error

```ts
export async function syncInventory(): Promise<void> {
  const snapshot = await warehouse.readInventory();
  const changedItems = getChangedItems(snapshot);
  await catalog.updateInventory(changedItems);
  await recordInventorySync(changedItems.length);
}
```

## Allowed

```ts
export async function syncInventory(): Promise<void> {
  const snapshot = await warehouse.readInventory();
  const changedItems = getChangedItems(snapshot);

  await catalog.updateInventory(changedItems);
  await recordInventorySync(changedItems.length);
}
```

## Autofix

Run ESLint or Oxlint with `--fix` to insert missing blank lines. The fix preserves comments, indentation, and line endings. Compact statements and gaps with line-specific directives may need manual editing.

## Disable the rule

Place the applicable comment immediately above the statement that follows the missing blank line.

### ESLint

```js
const snapshot = await warehouse.readInventory();
// eslint-disable-next-line slopguard/blank-lines-between-control-flow-groups
await catalog.updateInventory(snapshot);
```

### Oxlint

```js
const snapshot = await warehouse.readInventory();
// oxlint-disable-next-line slopguard/blank-lines-between-control-flow-groups
await catalog.updateInventory(snapshot);
```

### Entire project

To disable the rule for a project, set `"slopguard/blank-lines-between-control-flow-groups": "off"` under `rules` in its lint config.
