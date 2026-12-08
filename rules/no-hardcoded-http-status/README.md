# `slopguard/no-hardcoded-http-status`

Reports hardcoded HTTP status code literals in route response schemas, HTTP status calls, status properties and assignments, status comparisons, and status constants. Use a named enum from a status code library such as `StatusCodes` from `http-status-codes` or `HttpStatusCode` from `@angular/common/http`.

## Allowed

```ts
import { StatusCodes } from 'http-status-codes';
import { z } from 'zod';

export const userRouteSchema = {
  response: { [StatusCodes.OK]: z.string(), [StatusCodes.INTERNAL_SERVER_ERROR]: z.object({ error: z.string() }) },
};

export const isForbidden = (status: number): boolean => status === StatusCodes.FORBIDDEN;
```

## Reports an error

```ts
import { z } from 'zod';

const FORBIDDEN_STATUS = 403;

export const userRouteSchema = {
  response: { 200: z.string(), 500: z.object({ error: z.string() }) },
};

export const isForbidden = (status: number): boolean => status === FORBIDDEN_STATUS;
```

## Disable the rule

Place the applicable comment immediately above the line with the status code literal.

### ESLint

```ts
// eslint-disable-next-line slopguard/no-hardcoded-http-status
reply.code(418).send();
```

### Oxlint

```ts
// oxlint-disable-next-line slopguard/no-hardcoded-http-status
reply.code(418).send();
```

### Entire project

To disable the rule for a project, set `"slopguard/no-hardcoded-http-status": "off"` under `rules` in its lint config.
