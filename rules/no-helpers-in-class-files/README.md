# `slopguard/no-helpers-in-class-files`

Keep class files limited to classes. Declare file-level helpers in a dedicated utils file, such as `collection.initializer.utils.ts`, and file-level values in a dedicated consts file, such as `collection.initializer.consts.ts`, and import them where needed. In files with a class declaration, the rule reports file-level functions and variables, including named and default exports. Imports, types, ambient `declare` variables, classes, and class members are allowed.

Variables whose initializer uses `import.meta`, `__filename`, or `__dirname`, such as `basename(fileURLToPath(import.meta.url))`, are allowed because their value depends on the file that declares them.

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

```ts
const currentFileName = basename(fileURLToPath(import.meta.url));

export class CollectionInitializer {
  readonly source = currentFileName;
}
```

## Reports an error

```ts
export const isCollectionEmpty = (size: number): boolean => size === 0;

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

```ts
const DEFAULT_PAGE_SIZE = 100;
const httpsAgent = new https.Agent({ keepAlive: true });

export class CollectionInitializer {
  readonly pageSize = DEFAULT_PAGE_SIZE;
  readonly agent = httpsAgent;
}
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
