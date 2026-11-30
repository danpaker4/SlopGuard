# `slopguard/single-line-imports`

Requires one single-line ES module import declaration per module specifier in each file. Type, value, and side-effect imports all count.

## Allowed

```ts
import { getUser, saveUser, type User } from './api';
import { formatUser, parseUser } from './format';
```

## Reports an error

```ts
import { getUser } from './api';
import { saveUser } from './api';

import {
  formatUser,
  parseUser,
} from './format';
```

## Autofix

Run ESLint or Oxlint with `--fix` to collapse line breaks between tokens in a multiline import and to merge a duplicate import into the first import of the same module. The fix preserves string literals and type-only imports, and leaves imports with internal comments, multiline string literals, namespace imports, different default names, type-only default imports, or import attributes for manual editing. A file with several duplicates of one module may need more than one Oxlint `--fix` run.

## Disable the rule

To allow an exception, place the comment immediately above the line where the reported import starts. The comment applies only to the following line.

### ESLint

```ts
import * as api from './api';
// eslint-disable-next-line slopguard/single-line-imports
import { getUser } from './api';
```

### Oxlint

```ts
import * as api from './api';
// oxlint-disable-next-line slopguard/single-line-imports
import { getUser } from './api';
```

### Entire project

To disable the rule for a project, set `"slopguard/single-line-imports": "off"` under `rules` in its lint config.
