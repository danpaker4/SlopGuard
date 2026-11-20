# `slopguard/consts-in-consts-files`

Requires file-level `const` declarations, including exported constants, to be in files with a `.consts` segment in the filename, such as `retry.consts.ts` or `retry.consts.js`. Arrow functions and function expressions assigned to a `const` can appear in any file, as can local `const` declarations inside functions and blocks. Use `.schemas` files for [Zod schemas](../schemas-in-schemas-files/README.md).

## Allowed

`retry.consts.ts`

```ts
export const MAX_RETRIES = 3;
```

`retry.ts`

```ts
import { MAX_RETRIES } from './retry.consts';

export const canRetry = (attempt: number): boolean => {
  const nextAttempt = attempt + 1;

  return nextAttempt <= MAX_RETRIES;
};
```

## Reports an error

`retry.ts`

```typescript
export const MAX_RETRIES = 3;
```

## Disable the rule

To allow a file-level `const` in another file, place the comment immediately above the line with the declaration. The comment applies only to the following line.

### ESLint

```ts
// eslint-disable-next-line slopguard/consts-in-consts-files
export const MAX_RETRIES = 3;
```

### Oxlint

```ts
// oxlint-disable-next-line slopguard/consts-in-consts-files
export const MAX_RETRIES = 3;
```

### Entire project

To disable the rule for a project, set `"slopguard/consts-in-consts-files": "off"` under `rules` in its lint config.
