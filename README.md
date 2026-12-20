# Logloom

**Make sense of what happened.**

Logloom is a local-first log analysis workspace. Drop in a system or application log and quickly search, filter, inspect event patterns, and prepare a redacted report.

## Why Logloom?

Logs are useful right up until you need to read thousands of them. Logloom turns a plain-text log into a practical investigation workspace without sending the contents to a server.

- **Understand severity:** isolate errors, warnings, and informational events.
- **Find patterns:** surface repeated messages and inspect their source entries.
- **Follow the sequence:** scan timestamped activity in a compact timeline.
- **Search quickly:** match message text, source names, timestamps, and raw lines.
- **Share more safely:** export matching entries with common sensitive values redacted.
- **Stay private:** all parsing and analysis happens in your browser.

## Use it

1. Open the [Logloom app](https://renner-prox.github.io/logloom/).
2. Drop a .log, .txt, .out, .json, or .csv text file, or paste log text.
3. Filter by severity or press / to focus the search field.
4. Select an event for its full details.
5. Export a redacted text report of the current filtered results.

Click **Load sample** to explore without a log file.

## Run locally

No build step, package manager, account, or backend is required.

~~~sh
git clone https://github.com/RenNer-prox/logloom.git
cd logloom
python3 -m http.server 8000
~~~

Open http://localhost:8000.

ES modules require a local HTTP server; opening index.html directly with file:// may be blocked by browser security rules.

## Test

The parser and redaction tests use Node's built-in test runner. Node.js 18 or newer is recommended.

~~~sh
node --test
~~~

## Supported log formats

Logloom is format-tolerant rather than tied to one vendor. It recognizes common ISO-style timestamps, syslog-style dates, clock timestamps, and common severity words (ERROR, WARN, INFO, DEBUG, FATAL, and related terms). Lines that look like stack-trace continuations are attached to the preceding event.

Unrecognized lines are still searchable and retained. Timestamp parsing is best-effort; it does not claim to understand every structured logging schema.

## Privacy and redaction

Log files are read with the browser File API and processed in memory. There is no upload endpoint, analytics, remote font, or third-party runtime dependency.

The report export applies best-effort redaction for common email addresses, IPv4 addresses, bearer tokens, credential-like key/value pairs, and long hexadecimal identifiers. **Redaction is not a guarantee of anonymity.** Review exported reports before sharing them; secrets can appear in formats that automated patterns do not recognize.

Clearing the workspace removes the active entries from app state. Closing the tab also clears the in-memory workspace.

## Project structure

- index.html — accessible app structure and dialogs
- styles.css — responsive interface
- src/parser.js — parsing, summaries, filtering, timeline data
- src/redact.js — best-effort redaction rules
- src/app.js — browser interface and local file handling
- tests/parser.test.js — Node test suite

## Contributing

Bug reports and focused pull requests are welcome. See CONTRIBUTING.md before opening a change.

## License

MIT. See LICENSE.