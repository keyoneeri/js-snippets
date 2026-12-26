# JS Snippets

Small JavaScript helper functions, each with a test. No dependencies.

| Function | What it does |
| --- | --- |
| `slugify(text)` | Turns a title into a URL-friendly string |
| `chunk(items, size)` | Splits an array into groups of a given size |
| `formatDuration(seconds)` | Formats seconds as `1h 2m 3s` |
| `groupBy(items, key)` | Groups objects by a property, returned as a `Map` |
| `truncate(text, length)` | Shortens text to a maximum length, ending in `…` |

## Running the tests

```sh
node --test
```

## Adding a snippet

1. Add the function to `snippets.js` and export it.
2. Add a test to `snippets.test.js`.
3. Add a row to the table above.

## Ideas for later

- [ ] `debounce(fn, ms)`
- [ ] `unique(items)`
- [ ] `capitalize(text)`
