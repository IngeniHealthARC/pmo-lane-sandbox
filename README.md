# pmo-lane-sandbox (throwaway test repository for the first PMO working lane)

Purpose: the first real Sonnet lane run, independent Opus review and Beta merge. Contains nothing sensitive and nothing that is production.

Branches:
- `main`: untouched baseline (never written by a lane).
- `beta/pmo-lane-sandbox`: the app's isolated Beta branch (made from `main`). Lanes start from it and write only to `lane/<app>-<row>` branches; merges to it are approved by a named person.

Note: only `main` is guaranteed to exist in every checkout; `beta/pmo-lane-sandbox` and the `lane/...` branches are created by the lane runner and may not be present locally.

## Running tests

Requires Node.js (the built-in test runner is used; there are no dependencies to install).

```
npm test
```

This runs `node --test test/`. Run it before handing work back; all tests must pass.

## Branch model

1. `main` is the baseline. A lane never writes to it.
2. `beta/pmo-lane-sandbox` is the isolated Beta branch, made from `main`. Lanes start from it.
3. Each work row is built on its own branch named `lane/<app>-<row>`. Lanes write only to these branches.
4. The `ci` check is listed in `.helix/required-checks.json` as required for a change. That file points at the workflow `.github/workflows/ci.yml`, which is not in this checkout yet (it is added by LANE-DEMO-1219E-1), so run `npm test` locally until it lands.

## Merge approval

A lane branch is merged into `beta/pmo-lane-sandbox` only after an independent review and approval by a named person (the approver) recorded for the application. Lanes and the reviewer do not merge on their own. The approver's name is assigned per application by the project owner and is not recorded in this repository; ask the owner who it is.

Suggested first work item for the lane (tiny): "add a `farewell(name)` function to src/greeting.mjs with a test in test/greeting.test.mjs".
