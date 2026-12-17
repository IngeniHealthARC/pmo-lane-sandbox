# pmo-lane-sandbox (throwaway test repository for the first PMO working lane)

Purpose: the first real Sonnet lane run, independent Opus review and Beta merge. Contains nothing sensitive and nothing that is production.

Branches:
- `main`: untouched baseline (never written by a lane).
- `beta/pmo-lane-sandbox`: the app's isolated Beta branch (made from `main`). Lanes start from it and write only to `lane/<app>-<row>` branches; merges to it are approved by a named person.

Suggested first work item for the lane (tiny): "add a `farewell(name)` function to src/greeting.mjs with a test in test/greeting.test.mjs".
