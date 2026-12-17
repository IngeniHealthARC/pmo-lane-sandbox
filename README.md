# pmo-lane-sandbox (throwaway test repository for the first PMO working lane)

Purpose: the first real Sonnet lane run, independent Opus review and Beta merge. Contains nothing sensitive and nothing that is production.

Branches:
- `main`: untouched baseline (never written by a lane).
- `beta/pmo-lane-sandbox`: the app's isolated Beta branch (made from `main`). Lanes start from it and write only to `lane/<app>-<row>` branches; merges to it are approved by a named person.

## Running tests

Tests use Node's built-in test runner, so there are no dependencies to install. This requires Node 24 or later. From the repository root run:

```
npm test
```

This runs `node --test test/`, which executes every test file in the `test/` directory (for example `test/greeting.test.mjs`).

Suggested first work item for the lane (tiny): "add a `farewell(name)` function to src/greeting.mjs with a test in test/greeting.test.mjs".
