# `slopguard/schemas-in-schemas-files`

Requires file-level Zod and Joi schema declarations and direct default exports of those schemas to be in files with a `schemas` filename segment, such as `schemas.ts` or `user.schemas.ts`. The rule recognizes imports from either library, chained schema builders, and schemas derived from those declarations in the same file. It also reports object and array literals that hold such a schema at any depth, such as a Fastify route schema with `params` and `body` entries. Literals that only reference schemas imported from another file are allowed outside `schemas` files. Local schemas inside functions and blocks can appear in any file.

Inside a `schemas` file, only runtime schema declarations (Zod, Joi, and JSON/BSON schema objects), schema factory functions that return a runtime schema, re-exports, and unexported helper functions (such as predicates used in `.refine()` or `.transform()`) are allowed. Exported helpers, validators (such as `validate(schema)`), classes, and other non-schema runtime statements are reported so they live in a dedicated config, utils, or service file.

## Allowed

`user.schemas.ts`

```ts
import { z } from 'zod';

const isNonBlank = (value: string): boolean => value.trim().length > 0;

export const userSchema = z.object({ name: z.string().refine(isNonBlank) });

export const partialUserSchema = userSchema.partial();
```

`user.ts`

```ts
import { userSchema } from './user.schemas';

export function isValidUser(input: unknown): boolean {
  return userSchema.safeParse(input).success;
}
```

`user.routes.ts`

```ts
import { userSchema } from './user.schemas';

export const createUserRouteSchema = { body: userSchema };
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

`user.routes.ts`

```typescript
import type { FastifySchema } from 'fastify';
import { z } from 'zod';

export const createUserRouteSchema = {
  body: z.object({ name: z.string() }),
  response: { 201: z.object({ id: z.string() }) },
} satisfies FastifySchema;
```

`user-config.schemas.ts`

```typescript
import { z } from 'zod';

declare function validate<T>(schema: z.ZodType<T>): () => T;

export const userConfigSchema = z.object({ hostName: z.string() });

export const getUserConfig = validate(userConfigSchema);
```

Set the rule's filename segment to `"schema"` to allow names such as `schema.ts` and `user.schema.ts`. The default segment is `"schemas"`.

```json
{ "slopguard/schemas-in-schemas-files": ["error", "schema"] }
```

## Disable the rule

To allow a schema in another file, or a non-schema declaration in a schemas file, place the comment immediately above the line with the declaration. The comment applies only to the following line.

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
