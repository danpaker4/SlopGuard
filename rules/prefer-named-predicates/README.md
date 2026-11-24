# `slopguard/prefer-named-predicates`

Move equality and ordering comparisons into named predicates or use an existing utility. A named function can return the comparison directly or as part of a logical expression. In TypeScript, a named function with an explicit `boolean` return type or type predicate can also use comparisons in intermediate checks.

The preset sets `ignoreUtilityChecks` to `true` so that `prefer-existing-utility` handles comparisons covered by both rules. Use `"slopguard/prefer-named-predicates": ["error", { "ignoreUtilityChecks": true }]` to apply the same option in an individual rule configuration.

## Allowed

```js
const isReady = (job) => job.status === 'ready';
const readyJobs = jobs.filter(isReady);
const empty = isEmpty(jobs);
```

## Reports an error

```js
const ready = job.status === 'ready';
const readyJobs = jobs.filter((job) => job.status === 'ready');
const empty = jobs.length === 0;
```

## Disable the rule

Place the applicable comment immediately above the comparison.

### ESLint

```js
// eslint-disable-next-line slopguard/prefer-named-predicates
const matches = actual === expected;
```

### Oxlint

```js
// oxlint-disable-next-line slopguard/prefer-named-predicates
const matches = actual === expected;
```

### Entire project

Set `"slopguard/prefer-named-predicates": "off"` under `rules` in the lint config.
