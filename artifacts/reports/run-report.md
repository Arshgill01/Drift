## Objective

Add a Playwright-based judge-flow review harness for Drift that covers the core judge-facing pages, captures full-page screenshots, fails on practical console/runtime issues, retains traces on failure, and is runnable locally.

## Pages covered

- Home page (`/`)
- Briefing detail (`/briefings/[id]` via first feed item)
- Profile page (`/profile`)
- Chat page with guardrail flow (`/chat`)
- System view (`/system`)

## Files changed

- `package.json`
- `package-lock.json`
- `playwright.config.ts`
- `tests/e2e/playwright.config.ts`
- `tests/e2e/judge-flow.spec.ts`
- `artifacts/reports/execplan-playwright-judge-flow.md`
- `artifacts/reports/run-report.md`
- `artifacts/screenshots/judge-home.png`
- `artifacts/screenshots/judge-briefing-detail.png`
- `artifacts/screenshots/judge-profile.png`
- `artifacts/screenshots/judge-chat.png`
- `artifacts/screenshots/judge-system-view.png`

## Commands executed

1. `npm install -D @playwright/test`
2. `npx playwright install chromium`
3. `npm run review:judge`
4. `npm run typecheck`
5. `npm run build`
6. `npm run typecheck` (after build, to satisfy `.next/types` precondition)
7. `npx playwright test` (follow-up validation for default command path)
8. `npm run typecheck`
9. `npm run build`
10. `npm run typecheck` (after build)

Additional notes on command behavior:
- Initial non-escalated `npm install -D @playwright/test` failed due DNS/network sandbox; rerun with escalation succeeded.
- Initial non-escalated `npx playwright install chromium` failed due sandbox write permission on browser cache; rerun with escalation succeeded.
- Initial non-escalated `npm run review:judge` failed because sandbox blocked binding the local web server port; rerun with escalation succeeded.
- Running plain `npx playwright test` without a root Playwright config initially fails with `Cannot navigate to invalid URL` because no `baseURL` is loaded.
- Added root `playwright.config.ts` to re-export `tests/e2e/playwright.config.ts`, then validated `npx playwright test` passes.
- `npm run typecheck` can fail before a build in this repo if `.next/types` has not been freshly generated.

## Test/build results

- `npm run review:judge`: PASS (5/5)
- `npx playwright test`: PASS (5/5)
- `npm run build`: PASS
- `npm run typecheck`: PASS (final run)

## Screenshots and artifacts generated

Screenshots under `artifacts/screenshots/`:
- `judge-home.png`
- `judge-briefing-detail.png`
- `judge-profile.png`
- `judge-chat.png`
- `judge-system-view.png`

Playwright artifacts:
- HTML report: `artifacts/playwright-report/index.html`
- Results marker: `artifacts/playwright-results/.last-run.json`
- Trace policy is configured as `retain-on-failure` in `tests/e2e/playwright.config.ts`.
- No trace zip was generated in this run because all tests passed.

## Current failures

- None in the final verification run.

## Unresolved risks

- Existing repo `typecheck` workflow depends on generated `.next/types`; running `typecheck` before `build` may fail in a clean or partially-cleaned workspace.
- A stale directory from the first config iteration still exists at `tests/e2e/artifacts/` and is not used by the final config.

## Recommended next step

Optionally add/adjust `.gitignore` rules for generated Playwright output directories (`artifacts/playwright-report`, `artifacts/playwright-results`, and stale `tests/e2e/artifacts`) depending on whether you want these runtime outputs committed.
