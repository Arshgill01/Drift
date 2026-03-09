---
name: release-gate
description: Use before claiming a Drift task is done, before opening a PR, or before preparing a demo build. Runs the required acceptance gate and produces a final run report.
---

Apply the Drift release gate.

## Required checks

For most substantial work, run:

- npm run typecheck
- npm run build

If workflow or domain logic changed, also run:

- npm run evals

If browser tests exist, also run:

- npx playwright test

## Pass criteria

- required commands pass
- no known blocker remains hidden
- artifacts/reports/run-report.md is updated
- open risks are explicitly listed if anything is incomplete

## Do not

- claim readiness without command evidence
- hide warnings that may affect the demo
- merge broad unrelated cleanup into the same task
