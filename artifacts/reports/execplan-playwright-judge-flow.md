### Title

Playwright Judge-Flow Review Harness

### Why

Drift needs a repeatable browser-level review path for the judge-facing flow so regressions and runtime issues are caught early with concrete evidence.

### Goal

Install and configure Playwright, add judge-flow review tests for five core pages, capture screenshots under `artifacts/screenshots/`, retain traces on failures, and provide a local command to run the harness.

### Non-goals

- Redesigning any UI
- Refactoring core product logic beyond what is required for harness stability
- Expanding test coverage beyond the five requested judge-facing pages

### Constraints

- Preserve existing UI and product flow
- Prefer stable selectors and minimal intrusive app changes
- Fail clearly on console/runtime errors where practical
- Keep artifacts under `artifacts/`
- Update `artifacts/reports/run-report.md` with outcomes and failures

### Relevant files

- `package.json`
- `package-lock.json`
- `tests/e2e/playwright.config.ts`
- `tests/e2e/judge-flow.spec.ts`
- `tests/e2e/helpers/*.ts` (if needed)
- `artifacts/screenshots/`
- `artifacts/reports/run-report.md`

### Plan

#### Stage 1: Install + configure Playwright

- Purpose: make Playwright runnable locally with deterministic artifact paths.
- Files to touch:
  - `package.json`
  - `package-lock.json`
  - `tests/e2e/playwright.config.ts`
- Commands to run:
  - `npm install -D @playwright/test`
  - `npx playwright install --with-deps chromium` (or fallback to `npx playwright install chromium`)
- Expected artifacts:
  - Playwright dependency installed
  - config with failure trace retention and test output under `artifacts/`

#### Stage 2: Build judge-flow review tests

- Purpose: validate judge-facing pages and capture screenshots.
- Files to touch:
  - `tests/e2e/judge-flow.spec.ts`
  - optional helper file in `tests/e2e/helpers/`
- Commands to run:
  - `npm run review:judge`
- Expected artifacts:
  - full-page screenshots for:
    - home
    - briefing detail
    - profile
    - chat
    - system view
  - failures include trace bundles

#### Stage 3: Run required project checks

- Purpose: ensure harness integration does not break build/type safety.
- Files to touch:
  - none expected
- Commands to run:
  - `npm run typecheck`
  - `npm run build`
- Expected artifacts:
  - successful typecheck/build or documented failures

#### Stage 4: Report completion

- Purpose: document implementation and current status.
- Files to touch:
  - `artifacts/reports/run-report.md`
- Commands to run:
  - `git status --short`
- Expected artifacts:
  - run report with objective, file list, commands, results, screenshots, unresolved risks, and next step

### Acceptance criteria

- Playwright is installed and runnable in this repo
- A local script/command exists for judge-flow review execution
- Judge-flow tests cover:
  - home page
  - briefing detail
  - profile page
  - chat page
  - system view
- At least one full-page screenshot per required page is saved under `artifacts/screenshots/`
- Traces are retained on failure
- `artifacts/reports/run-report.md` is updated with work done, commands, and current failures

### Risks

- Browser install may fail in sandboxed/no-network environment
- Dynamic seeded content may make selectors brittle if tied to volatile text
- Server timing may cause navigation/assertion flakiness if waits are too strict

### Rollback or fallback

If browser setup or full suite execution fails, keep config/spec changes and document exact blockers and failing commands in `artifacts/reports/run-report.md`, including partial artifact output.
