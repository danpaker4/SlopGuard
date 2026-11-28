# `slopguard/schemas-in-schemas-files`

Requires file-level Zod and Joi schema declarations and direct default exports of those schemas to be in files with a `schemas` filename segment, such as `schemas.ts` or `user.schemas.ts`. The rule recognizes imports from either library, chained schema builders, and schemas derived from those declarations in the same file. Local schemas inside functions and blocks can appear in any file.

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

`page.event.ts`

```typescript
import Joi from 'joi';

const pageSchema = Joi.object({ skip: Joi.number().required() });
```

## Disable the rule

To allow a schema in another file, place the comment immediately above the line with the declaration. The comment applies only to the following line.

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
