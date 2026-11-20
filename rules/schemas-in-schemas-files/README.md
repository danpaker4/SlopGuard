# `slopguard/schemas-in-schemas-files`

Requires file-level Zod schema declarations and direct default exports of Zod schemas to be in files with a `.schemas` segment in the filename, such as `user.schemas.ts` or `user.schemas.js`. The rule recognizes Zod imports, schema builders chained from them, and schemas derived from those declarations in the same file. Local schemas inside functions and blocks can appear in any file.

## Allowed

`user.schemas.ts`

```ts
import { z } from 'zod';

export const userSchema = z.object({ name: z.string() });

export const partialUserSchema = userSchema.partial();
```

`user.ts`

```ts
import { userSchema } from './user.schemas';

export function isValidUser(input: unknown): boolean {
  return userSchema.safeParse(input).success;
}
```

## Reports an error

`user.ts`

```typescript
import { z } from 'zod';

export const userSchema = z.object({ name: z.string() });
```

## Disable the rule

To allow a Zod schema in another file, place the comment immediately above the line with the declaration. The comment applies only to the following line.

### ESLint

```ts
import { z } from 'zod';

// eslint-disable-next-line slopguard/schemas-in-schemas-files
export const userSchema = z.object({ name: z.string() });
```

### Oxlint

```ts
import { z } from 'zod';

// oxlint-disable-next-line slopguard/schemas-in-schemas-files
export const userSchema = z.object({ name: z.string() });
```

### Entire project

To disable the rule for a project, set `"slopguard/schemas-in-schemas-files": "off"` under `rules` in its lint config.
