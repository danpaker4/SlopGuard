# `slopguard/no-helpers-in-class-files`

Declare file-level helpers in a dedicated utils file, such as `collection.initializer.utils.ts`, and import them where needed. The rule reports unexported file-level function declarations and variables initialized with an arrow function or function expression anywhere in a file with a class declaration. Imports, types, other variables, and exported functions are allowed.

## Allowed

`collection.initializer.utils.ts`

```ts
export const isCollectionEmpty = (size: number): boolean => size === 0;
```

`collection.initializer.ts`

```ts
import { isCollectionEmpty } from './collection.initializer.utils';

export class CollectionInitializer {
  isEmpty(size: number): boolean {
    return isCollectionEmpty(size);
  }
}
```

```ts
export class CollectionInitializer {
  private static isCollectionEmpty(size: number): boolean {
    return size === 0;
  }

  isEmpty(size: number): boolean {
    return CollectionInitializer.isCollectionEmpty(size);
  }
}
```

## Reports an error

```ts
const isCollectionEmpty = (size: number): boolean => size === 0;

export class CollectionInitializer {
  isEmpty(size: number): boolean {
    return isCollectionEmpty(size);
  }
}
```

```ts
export class CollectionInitializer {
  isEmpty(size: number): boolean {
    return isCollectionEmpty(size);
  }
}

const isCollectionEmpty = (size: number): boolean => size === 0;
```

## Disable the rule

Place the applicable comment immediately above the helper.

### ESLint

```ts
// eslint-disable-next-line slopguard/no-helpers-in-class-files
const createDefaults = () => ({ pageSize: 100 });

class CollectionInitializer {
  static defaults = createDefaults();
}
```

### Oxlint

```ts
// oxlint-disable-next-line slopguard/no-helpers-in-class-files
const createDefaults = () => ({ pageSize: 100 });

class CollectionInitializer {
  static defaults = createDefaults();
}
```

### Entire project

Set `"slopguard/no-helpers-in-class-files": "off"` under `rules` in the lint config.
