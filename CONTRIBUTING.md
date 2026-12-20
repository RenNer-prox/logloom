# Contributing

Thanks for considering a contribution to Logloom.

## Before you start

- Search existing issues before opening a new one.
- For substantial changes, open an issue first so the scope can be discussed.
- Keep the app dependency-free unless a dependency is essential and justified.
- Never add telemetry, remote log processing, or network requests that include log contents.

## Development

Run a local server:

~~~sh
python3 -m http.server 8000
~~~

Run tests with Node.js 18 or newer:

~~~sh
node --test
~~~

## Pull request checklist

- [ ] The change solves one clearly described problem.
- [ ] Existing tests pass and new behavior has tests.
- [ ] The interface works at mobile and desktop widths.
- [ ] User-provided log content remains local.
- [ ] Exported content is escaped or safely serialized.
- [ ] Documentation is updated where needed.

Please include reproduction steps for bug fixes and screenshots for visible UI changes. Do not attach real logs containing credentials, personal data, or private infrastructure details; use synthetic examples.