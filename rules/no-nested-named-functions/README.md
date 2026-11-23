# `slopguard/no-nested-named-functions`

Declare named helpers outside their enclosing function and pass in any values the helper needs. The rule reports function declarations and variables initialized with an arrow function or function expression inside another function. Inline callbacks passed directly to a method or function are allowed.

## Allowed

```js
function logStage(logger, collection, payload) {
  logger.info({ collection, date: payload.date });
}

function createConsumer(entry, logger, consumer) {
  return consumer.onValidPayload((payload) => logStage(logger, entry.collection, payload));
}
```

## Reports an error

```js
function createConsumer(entry, logger, consumer) {
  const logStage = (payload) => logger.info({ collection: entry.collection, date: payload.date });

  return consumer.onValidPayload(logStage);
}
```

```js
function makeConsumer(consumer) {
  function handlePayload(payload) {
    return payload.data;
  }

  return consumer.onValidPayload(handlePayload);
}
```

## Disable the rule

Place the applicable comment immediately above the declaration.

### ESLint

```js
function createLogger(logger) {
  // eslint-disable-next-line slopguard/no-nested-named-functions
  const logStage = (payload) => logger.info({ date: payload.date });

  return logStage;
}
```

### Oxlint

```js
function createLogger(logger) {
  // oxlint-disable-next-line slopguard/no-nested-named-functions
  const logStage = (payload) => logger.info({ date: payload.date });

  return logStage;
}
```

### Entire project

Set `"slopguard/no-nested-named-functions": "off"` under `rules` in the lint config.
