# pmo-lane-sandbox (throwaway test repository for the first PMO working lane)

Purpose: the first real Sonnet lane run, independent Opus review and Beta merge. Contains nothing sensitive and nothing that is production.

Branches:
- `main`: untouched baseline (never written by a lane).
- `beta/pmo-lane-sandbox`: the app's isolated Beta branch (made from `main`). Lanes start from it and write only to `lane/<app>-<row>` branches; merges to it are approved by a named person.

## Deployment

This repository is a throwaway sandbox. It is not deployed anywhere: there is no build step, no hosting target and no production environment. `package.json` is `private` and is never published.

How a change is released (merged):
1. A lane works one approved work row on its own branch, `lane/<app>-<row>`, started from `beta/pmo-lane-sandbox`.
2. The runner commits the lane's changes, and an independent review checks them.
3. The required check `ci` (listed in `.helix/required-checks.json`, which points at `.github/workflows/ci.yml`) must pass. That workflow file is not in the repository yet (it needs the Workflows permission to add), so the check is not defined until it is added. It should run `npm test` (`node --test test/`).
4. A named person approves the merge into `beta/pmo-lane-sandbox`. That merge is the only "release" in this repo.
5. `main` is the untouched baseline and is never written by a lane.

Suggested first work item for the lane (tiny): "add a `farewell(name)` function to src/greeting.mjs with a test in test/greeting.test.mjs".
