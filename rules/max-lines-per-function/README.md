# `slopguard/max-lines-per-function`

Limits each function to 40 lines by default, excluding blank lines and lines that contain only comments. Immediately invoked functions are not checked. Nested functions count toward the enclosing function and are also checked on their own.

`ignoreCallbacksOf` lists functions whose callbacks have no limit; functions nested inside those callbacks are still checked. The default, `["describe"]`, also covers variants such as `test.describe` and `describe.each`. Setting the option replaces the default.

Set `"slopguard/max-lines-per-function": ["error", { "max": 60, "ignoreCallbacksOf": ["describe", "register"] }]` under `rules` to change the limit or the list.

The examples below use `{ "max": 3, "ignoreCallbacksOf": ["describe", "register"] }`.

## Allowed

```js
server.register(async (app) => {
  app.get('/channels', listChannels);
  app.get('/channels/:id', getChannel);
  app.post('/channels', createChannel);
  app.delete('/channels/:id', deleteChannel);
});
```

## Reports an error

The `post` handler has 5 lines, over the example limit of 3. The `register` callback around it is ignored.

```js
server.register(async (app) => {
  app.get('/channels', listChannels);

  app.post('/channels', async (request, reply) => {
    const channel = await createChannel(request.body);

    await notifySubscribers(channel);
    await reply.code(201).send(channel);
  });
});
```

## Disable the rule

Place the applicable comment immediately above the line where the function starts.

### ESLint

```js
// eslint-disable-next-line slopguard/max-lines-per-function
function createReport() {}
```

### Oxlint

```js
// oxlint-disable-next-line slopguard/max-lines-per-function
function createReport() {}
```

### Entire project

Set `"slopguard/max-lines-per-function": "off"` under `rules` in the lint config.
